"""Stateless Cloud Firestore persistence for documents, chunks, embeddings, notes, and quizzes."""

from __future__ import annotations

import tempfile
import uuid
from pathlib import Path
from typing import Any

import httpx
import numpy as np

from app.cluster import ClusteringResult
from app.ingest import TextChunk

FIRESTORE_API_ROOT = "https://firestore.googleapis.com/v1"
BATCH_SIZE = 400


def _utc_now_iso() -> str:
    from datetime import datetime, timezone

    return datetime.now(timezone.utc).isoformat()


def to_firestore_value(value: Any) -> dict[str, Any]:
    """Convert a Python value to Firestore REST Value JSON."""
    if value is None:
        return {"nullValue": None}
    if isinstance(value, bool):
        return {"booleanValue": value}
    if isinstance(value, int):
        return {"integerValue": str(value)}
    if isinstance(value, float):
        return {"doubleValue": value}
    if isinstance(value, str):
        return {"stringValue": value}
    if isinstance(value, list):
        return {"arrayValue": {"values": [to_firestore_value(v) for v in value]}}
    if isinstance(value, dict):
        return {"mapValue": {"fields": {str(k): to_firestore_value(v) for k, v in value.items()}}}
    return {"stringValue": str(value)}


def from_firestore_value(raw: dict[str, Any]) -> Any:
    """Convert a Firestore REST Value JSON object back to Python types."""
    if "nullValue" in raw:
        return None
    if "booleanValue" in raw:
        return bool(raw["booleanValue"])
    if "integerValue" in raw:
        return int(raw["integerValue"])
    if "doubleValue" in raw:
        return float(raw["doubleValue"])
    if "stringValue" in raw:
        return raw["stringValue"]
    if "timestampValue" in raw:
        return raw["timestampValue"]
    if "arrayValue" in raw:
        vals = raw["arrayValue"].get("values") or []
        return [from_firestore_value(v) for v in vals]
    if "mapValue" in raw:
        fields = raw["mapValue"].get("fields") or {}
        return {k: from_firestore_value(v) for k, v in fields.items()}
    return None


def to_firestore_fields(data: dict[str, Any]) -> dict[str, Any]:
    """Encode a flat/nested dict into Firestore document ``fields``."""
    return {k: to_firestore_value(v) for k, v in data.items()}


def from_firestore_doc(doc: dict[str, Any]) -> dict[str, Any]:
    """Decode a Firestore REST document payload into a Python dict."""
    fields = doc.get("fields") or {}
    parsed = {k: from_firestore_value(v) for k, v in fields.items()}
    if "id" not in parsed and "name" in doc:
        parsed["id"] = doc["name"].rsplit("/", 1)[-1]
    return parsed


class FirestoreRestClient:
    """Thin Firestore REST wrapper authenticating with the user's Firebase ID token."""

    def __init__(self, project_id: str, database_id: str = "(default)") -> None:
        self.project_id = project_id
        self.database_id = database_id
        self.doc_root = f"projects/{project_id}/databases/{database_id}/documents"
        self.base_url = f"{FIRESTORE_API_ROOT}/{self.doc_root}"
        self.commit_url = (
            f"{FIRESTORE_API_ROOT}/projects/{project_id}/databases/{database_id}/documents:commit"
        )
        self._http = httpx.Client(timeout=30.0)

    def _headers(self, id_token: str) -> dict[str, str]:
        return {
            "Authorization": f"Bearer {id_token}",
            "Content-Type": "application/json",
        }

    def doc_name(self, rel_path: str) -> str:
        return f"{self.doc_root}/{rel_path.lstrip('/')}"

    def get_doc(self, rel_path: str, id_token: str) -> dict[str, Any] | None:
        res = self._http.get(
            f"{self.base_url}/{rel_path.lstrip('/')}",
            headers=self._headers(id_token),
        )
        if res.status_code == 404:
            return None
        res.raise_for_status()
        return from_firestore_doc(res.json())

    def set_doc(self, rel_path: str, data: dict[str, Any], id_token: str) -> None:
        res = self._http.patch(
            f"{self.base_url}/{rel_path.lstrip('/')}",
            headers=self._headers(id_token),
            json={"fields": to_firestore_fields(data)},
        )
        res.raise_for_status()

    def delete_doc(self, rel_path: str, id_token: str) -> None:
        res = self._http.delete(
            f"{self.base_url}/{rel_path.lstrip('/')}",
            headers=self._headers(id_token),
        )
        if res.status_code != 404:
            res.raise_for_status()

    def list_collection(self, rel_path: str, id_token: str) -> list[dict[str, Any]]:
        docs: list[dict[str, Any]] = []
        page_token: str | None = None
        url = f"{self.base_url}/{rel_path.lstrip('/')}"

        while True:
            params: dict[str, Any] = {"pageSize": 300}
            if page_token:
                params["pageToken"] = page_token
            res = self._http.get(url, headers=self._headers(id_token), params=params)
            if res.status_code == 404:
                break
            res.raise_for_status()
            body = res.json()
            for raw_doc in body.get("documents") or []:
                docs.append(from_firestore_doc(raw_doc))
            page_token = body.get("nextPageToken")
            if not page_token:
                break
        return docs

    def commit_writes(self, writes: list[dict[str, Any]], id_token: str) -> None:
        for i in range(0, len(writes), BATCH_SIZE):
            batch = writes[i : i + BATCH_SIZE]
            res = self._http.post(
                self.commit_url,
                headers=self._headers(id_token),
                json={"writes": batch},
            )
            res.raise_for_status()


class FirestoreStudyStore:
    """100% stateless Cloud Firestore store (vectors + metadata + notes + quizzes)."""

    def __init__(
        self,
        project_id: str,
        data_dir: str | Path | None = None,
        firestore_client: FirestoreRestClient | None = None,
    ) -> None:
        # Use system temp directory so serverless/read-only hosts (e.g. Vercel) never fail on ./data.
        self.uploads_dir = (
            Path(data_dir) / "uploads"
            if data_dir is not None
            else Path(tempfile.gettempdir()) / "studybuddy_uploads"
        )
        self.uploads_dir.mkdir(parents=True, exist_ok=True)
        self._fs = firestore_client or FirestoreRestClient(project_id=project_id)

    def _user_path(self, user_id: str, sub: str) -> str:
        return f"users/{user_id}/{sub}"

    def add_document(
        self,
        doc_id: str,
        filename: str,
        file_type: str,
        file_path: Path,
        chunks: list[TextChunk],
        embeddings: list[list[float]],
        user_id: str = "local",
        id_token: str = "",
    ) -> dict[str, Any]:
        now = _utc_now_iso()
        chunk_ids = [f"{doc_id}:{c.chunk_index}" for c in chunks]
        doc_record = {
            "id": doc_id,
            "user_id": user_id,
            "filename": filename,
            "file_type": file_type,
            "num_chunks": len(chunks),
            "uploaded_at": now,
            "last_studied_at": None,
        }

        writes: list[dict[str, Any]] = [
            {
                "update": {
                    "name": self._fs.doc_name(self._user_path(user_id, f"documents/{doc_id}")),
                    "fields": to_firestore_fields(doc_record),
                }
            }
        ]

        for cid, c, emb in zip(chunk_ids, chunks, embeddings):
            chunk_record = {
                "chunk_id": cid,
                "user_id": user_id,
                "doc_id": doc_id,
                "source_file": filename,
                "page": int(c.page),
                "chunk_index": int(c.chunk_index),
                "cluster_id": 0,
                "x": 0.0,
                "y": 0.0,
                "z": 0.0,
                "neighbors": [],
                "text": c.text,
                "embedding": [float(v) for v in emb],
            }
            writes.append(
                {
                    "update": {
                        "name": self._fs.doc_name(self._user_path(user_id, f"chunks/{cid}")),
                        "fields": to_firestore_fields(chunk_record),
                    }
                }
            )

        self._fs.commit_writes(writes, id_token)

        if file_path.exists():
            try:
                file_path.unlink()
            except OSError:
                pass

        return doc_record

    def delete_document(
        self,
        doc_id: str,
        user_id: str = "local",
        id_token: str = "",
    ) -> bool:
        doc = self._fs.get_doc(self._user_path(user_id, f"documents/{doc_id}"), id_token)
        if not doc:
            return False

        all_chunks = self._fs.list_collection(self._user_path(user_id, "chunks"), id_token)
        all_cards = self._fs.list_collection(self._user_path(user_id, "flashcards"), id_token)
        writes: list[dict[str, Any]] = [
            {"delete": self._fs.doc_name(self._user_path(user_id, f"documents/{doc_id}"))},
            {"delete": self._fs.doc_name(self._user_path(user_id, f"document_illustrations/{doc_id}"))},
        ]
        for ch in all_chunks:
            if ch.get("doc_id") == doc_id:
                cid = ch.get("chunk_id") or ch.get("id")
                writes.append(
                    {"delete": self._fs.doc_name(self._user_path(user_id, f"chunks/{cid}"))}
                )
        for card in all_cards:
            if card.get("doc_id") == doc_id and card.get("id"):
                writes.append(
                    {"delete": self._fs.doc_name(self._user_path(user_id, f"flashcards/{card['id']}"))}
                )
        self._fs.commit_writes(writes, id_token)
        return True

    def list_documents(self, user_id: str = "local", id_token: str = "") -> list[dict[str, Any]]:
        docs = self._fs.list_collection(self._user_path(user_id, "documents"), id_token)
        docs.sort(key=lambda d: d.get("uploaded_at") or "", reverse=True)
        return docs

    def touch_documents_studied(
        self,
        doc_ids: list[str],
        user_id: str = "local",
        id_token: str = "",
    ) -> None:
        unique_ids = [d for d in set(doc_ids) if d]
        if not unique_ids:
            return
        now = _utc_now_iso()
        writes = [
            {
                "update": {
                    "name": self._fs.doc_name(self._user_path(user_id, f"documents/{did}")),
                    "fields": to_firestore_fields({"last_studied_at": now}),
                },
                "updateMask": {"fieldPaths": ["last_studied_at"]},
            }
            for did in unique_ids
        ]
        try:
            self._fs.commit_writes(writes, id_token)
        except Exception:
            # Ignore if a referenced document was deleted before note/review timestamp touch.
            pass

    def get_all_chunks_for_clustering(
        self,
        user_id: str = "local",
        id_token: str = "",
    ) -> tuple[list[str], list[str], list[list[float]], list[dict[str, Any]]]:
        raw_chunks = self._fs.list_collection(self._user_path(user_id, "chunks"), id_token)
        ids: list[str] = []
        texts: list[str] = []
        embs: list[list[float]] = []
        metas: list[dict[str, Any]] = []

        for ch in raw_chunks:
            emb = ch.get("embedding")
            if not emb:
                continue
            cid = ch.get("chunk_id") or ch.get("id")
            ids.append(str(cid))
            texts.append(ch.get("text", ""))
            embs.append([float(v) for v in emb])
            metas.append(
                {
                    "user_id": user_id,
                    "doc_id": ch.get("doc_id", ""),
                    "source_file": ch.get("source_file", ""),
                    "page": int(ch.get("page", 1)),
                    "chunk_index": int(ch.get("chunk_index", 0)),
                    "topic_cluster": int(ch.get("cluster_id", 0)),
                }
            )
        return ids, texts, embs, metas

    def save_clustering_result(
        self,
        chunk_ids: list[str],
        metadatas: list[dict[str, Any]],
        result: ClusteringResult,
        user_id: str = "local",
        id_token: str = "",
    ) -> None:
        existing_clusters = self._fs.list_collection(self._user_path(user_id, "clusters"), id_token)
        prior_reviews = {
            c.get("label"): (c.get("review_count", 0), c.get("last_reviewed_at"))
            for c in existing_clusters
        }

        writes: list[dict[str, Any]] = [
            {"delete": self._fs.doc_name(self._user_path(user_id, f"clusters/{c.get('id')}"))}
            for c in existing_clusters
        ]

        if not chunk_ids:
            if writes:
                self._fs.commit_writes(writes, id_token)
            return

        for c in result.clusters:
            review_count, last_reviewed = prior_reviews.get(c.label, (0, None))
            cluster_doc = {
                "id": int(c.cluster_id),
                "user_id": user_id,
                "label": c.label,
                "keywords": c.keywords,
                "color": c.color,
                "center_x": float(c.center[0]),
                "center_y": float(c.center[1]),
                "center_z": float(c.center[2]),
                "chunk_count": int(c.chunk_count),
                "last_reviewed_at": last_reviewed,
                "review_count": int(review_count or 0),
            }
            writes.append(
                {
                    "update": {
                        "name": self._fs.doc_name(
                            self._user_path(user_id, f"clusters/{c.cluster_id}")
                        ),
                        "fields": to_firestore_fields(cluster_doc),
                    }
                }
            )

        for idx, cid in enumerate(chunk_ids):
            xyz = result.coords[idx]
            patch = {
                "cluster_id": int(result.labels[idx]),
                "x": float(xyz[0]),
                "y": float(xyz[1]),
                "z": float(xyz[2]),
                "neighbors": result.neighbors.get(cid, []),
            }
            writes.append(
                {
                    "update": {
                        "name": self._fs.doc_name(self._user_path(user_id, f"chunks/{cid}")),
                        "fields": to_firestore_fields(patch),
                    },
                    "updateMask": {"fieldPaths": ["cluster_id", "x", "y", "z", "neighbors"]},
                }
            )

        self._fs.commit_writes(writes, id_token)

    def query_similar(
        self,
        query_embedding: list[float],
        top_k: int = 5,
        user_id: str = "local",
        id_token: str = "",
    ) -> list[dict[str, Any]]:
        raw_chunks = self._fs.list_collection(self._user_path(user_id, "chunks"), id_token)
        candidates = [ch for ch in raw_chunks if ch.get("embedding")]
        if not candidates:
            return []

        q_vec = np.asarray(query_embedding, dtype=np.float32)
        q_norm = float(np.linalg.norm(q_vec)) or 1.0
        q_unit = q_vec / q_norm

        mat = np.asarray([ch["embedding"] for ch in candidates], dtype=np.float32)
        norms = np.linalg.norm(mat, axis=1, keepdims=True)
        norms = np.where(norms < 1e-8, 1.0, norms)
        unit_mat = mat / norms

        if unit_mat.shape[1] != q_unit.shape[0]:
            return []

        sims = unit_mat @ q_unit
        n_results = max(1, min(top_k, len(candidates)))
        top_indices = np.argsort(sims)[::-1][:n_results]

        clusters = self._fs.list_collection(self._user_path(user_id, "clusters"), id_token)
        cluster_map = {int(c["id"]): c for c in clusters}

        results: list[dict[str, Any]] = []
        for idx in top_indices:
            ch = candidates[int(idx)]
            cluster_id = int(ch.get("cluster_id", 0))
            c_info = cluster_map.get(cluster_id, {})
            similarity = max(0.0, min(1.0, float(sims[int(idx)])))
            results.append(
                {
                    "chunk_id": ch.get("chunk_id") or ch.get("id"),
                    "doc_id": ch.get("doc_id", ""),
                    "source_file": ch.get("source_file", "unknown"),
                    "page": int(ch.get("page", 1)),
                    "chunk_index": int(ch.get("chunk_index", 0)),
                    "topic_cluster": cluster_id,
                    "cluster_label": c_info.get("label", f"Cluster {cluster_id}"),
                    "cluster_color": c_info.get("color", "#00b4ff"),
                    "text": ch.get("text", ""),
                    "score": round(similarity, 4),
                }
            )
        return results

    def get_map_data(self, user_id: str = "local", id_token: str = "") -> dict[str, Any]:
        raw_clusters = self._fs.list_collection(self._user_path(user_id, "clusters"), id_token)
        raw_clusters.sort(key=lambda c: int(c.get("id", 0)))
        clusters = [
            {
                "id": int(c["id"]),
                "label": c.get("label", ""),
                "keywords": c.get("keywords") or [],
                "color": c.get("color", "#00b4ff"),
                "center": [
                    float(c.get("center_x", 0.0)),
                    float(c.get("center_y", 0.0)),
                    float(c.get("center_z", 0.0)),
                ],
                "chunk_count": int(c.get("chunk_count", 0)),
                "last_reviewed_at": c.get("last_reviewed_at"),
                "review_count": int(c.get("review_count", 0)),
            }
            for c in raw_clusters
        ]
        cluster_map = {c["id"]: c for c in clusters}

        raw_chunks = self._fs.list_collection(self._user_path(user_id, "chunks"), id_token)
        raw_chunks.sort(key=lambda ch: (ch.get("source_file", ""), int(ch.get("chunk_index", 0))))

        nodes: list[dict[str, Any]] = []
        edge_set: set[tuple[str, str]] = set()
        for ch in raw_chunks:
            cid = ch.get("chunk_id") or ch.get("id")
            nbrs = ch.get("neighbors") or []
            for nbr in nbrs:
                pair = (cid, nbr) if cid < nbr else (nbr, cid)
                edge_set.add(pair)
            cluster_id = int(ch.get("cluster_id", 0))
            c_info = cluster_map.get(cluster_id, {})
            text = ch.get("text", "")
            snippet = " ".join(text.split())
            if len(snippet) > 160:
                snippet = snippet[:157].rstrip() + "..."
            nodes.append(
                {
                    "chunk_id": cid,
                    "doc_id": ch.get("doc_id", ""),
                    "source_file": ch.get("source_file", ""),
                    "page": int(ch.get("page", 1)),
                    "chunk_index": int(ch.get("chunk_index", 0)),
                    "cluster_id": cluster_id,
                    "cluster_label": c_info.get("label", f"Cluster {cluster_id}"),
                    "color": c_info.get("color", "#00b4ff"),
                    "x": float(ch.get("x", 0.0)),
                    "y": float(ch.get("y", 0.0)),
                    "z": float(ch.get("z", 0.0)),
                    "preview": snippet,
                    "text": text,
                }
            )

        return {
            "nodes": nodes,
            "clusters": clusters,
            "edges": [{"source": a, "target": b} for a, b in sorted(edge_set)],
        }

    def get_chunk_detail(
        self,
        chunk_id: str,
        user_id: str = "local",
        id_token: str = "",
    ) -> dict[str, Any] | None:
        ch = self._fs.get_doc(self._user_path(user_id, f"chunks/{chunk_id}"), id_token)
        if not ch:
            return None

        cluster_id = int(ch.get("cluster_id", 0))
        cluster = self._fs.get_doc(self._user_path(user_id, f"clusters/{cluster_id}"), id_token) or {}
        notes = self.list_notes(limit=200, user_id=user_id, id_token=id_token)

        questions: list[dict[str, Any]] = []
        for note in notes:
            for cit in note.get("citations") or []:
                if cit.get("chunk_id") == chunk_id:
                    questions.append(
                        {
                            "id": note["id"],
                            "question": note["question"],
                            "answer": note["answer"],
                            "created_at": note["created_at"],
                            "score": cit.get("score"),
                        }
                    )
                    break

        self.touch_documents_studied([ch.get("doc_id", "")], user_id=user_id, id_token=id_token)
        return {
            "chunk_id": ch.get("chunk_id", chunk_id),
            "doc_id": ch.get("doc_id", ""),
            "source_file": ch.get("source_file", ""),
            "page": int(ch.get("page", 1)),
            "chunk_index": int(ch.get("chunk_index", 0)),
            "cluster_id": cluster_id,
            "text": ch.get("text", ""),
            "cluster_label": cluster.get("label", f"Cluster {cluster_id}"),
            "cluster_color": cluster.get("color", "#00b4ff"),
            "questions": questions,
        }

    def list_clusters_for_quiz(
        self,
        user_id: str = "local",
        id_token: str = "",
    ) -> list[dict[str, Any]]:
        raw = self._fs.list_collection(self._user_path(user_id, "clusters"), id_token)
        clusters = [
            {
                "id": int(c["id"]),
                "label": c.get("label", ""),
                "keywords": c.get("keywords") or [],
                "color": c.get("color", "#00b4ff"),
                "chunk_count": int(c.get("chunk_count", 0)),
                "last_reviewed_at": c.get("last_reviewed_at"),
                "review_count": int(c.get("review_count", 0)),
            }
            for c in raw
            if int(c.get("chunk_count", 0)) > 0
        ]
        clusters.sort(key=lambda c: (c["review_count"], c["last_reviewed_at"] or "", c["id"]))
        return clusters

    def get_cluster(
        self,
        cluster_id: int,
        user_id: str = "local",
        id_token: str = "",
    ) -> dict[str, Any] | None:
        c = self._fs.get_doc(self._user_path(user_id, f"clusters/{cluster_id}"), id_token)
        if not c:
            return None
        return {
            "id": int(c["id"]),
            "label": c.get("label", ""),
            "keywords": c.get("keywords") or [],
            "color": c.get("color", "#00b4ff"),
            "chunk_count": int(c.get("chunk_count", 0)),
            "last_reviewed_at": c.get("last_reviewed_at"),
            "review_count": int(c.get("review_count", 0)),
        }

    def get_cluster_passages(
        self,
        cluster_id: int,
        user_id: str = "local",
        id_token: str = "",
    ) -> list[dict[str, Any]]:
        raw = self._fs.list_collection(self._user_path(user_id, "chunks"), id_token)
        passages = [
            {
                "chunk_id": ch.get("chunk_id") or ch.get("id"),
                "doc_id": ch.get("doc_id", ""),
                "source_file": ch.get("source_file", ""),
                "page": int(ch.get("page", 1)),
                "chunk_index": int(ch.get("chunk_index", 0)),
                "text": ch.get("text", ""),
            }
            for ch in raw
            if int(ch.get("cluster_id", -1)) == int(cluster_id)
        ]
        passages.sort(key=lambda p: (p["source_file"], p["chunk_index"]))
        return passages

    def save_note(
        self,
        question: str,
        answer: str,
        citations: list[dict[str, Any]],
        used_llm: bool,
        user_id: str = "local",
        id_token: str = "",
    ) -> dict[str, Any]:
        note_id = str(uuid.uuid4())
        now = _utc_now_iso()
        # Omit raw embedding vectors from saved note citations to keep note documents compact.
        compact_citations = [
            {k: v for k, v in cit.items() if k != "embedding"} for cit in citations
        ]
        note_doc = {
            "id": note_id,
            "user_id": user_id,
            "question": question,
            "answer": answer,
            "used_llm": bool(used_llm),
            "citations": compact_citations,
            "created_at": now,
        }
        self._fs.set_doc(self._user_path(user_id, f"notes/{note_id}"), note_doc, id_token)
        self.touch_documents_studied(
            [c.get("doc_id", "") for c in compact_citations],
            user_id=user_id,
            id_token=id_token,
        )
        return note_doc

    def list_notes(
        self,
        limit: int = 50,
        user_id: str = "local",
        id_token: str = "",
    ) -> list[dict[str, Any]]:
        notes = self._fs.list_collection(self._user_path(user_id, "notes"), id_token)
        notes.sort(key=lambda n: n.get("created_at") or "", reverse=True)
        return notes[:limit]

    def save_generated_quiz(
        self,
        quiz_id: str,
        cluster_id: int,
        cluster_label: str,
        questions: list[dict[str, Any]],
        user_id: str = "local",
        id_token: str = "",
    ) -> None:
        record = {
            "id": quiz_id,
            "user_id": user_id,
            "cluster_id": int(cluster_id),
            "cluster_label": cluster_label,
            "questions": questions,
            "created_at": _utc_now_iso(),
        }
        self._fs.set_doc(
            self._user_path(user_id, f"generated_quizzes/{quiz_id}"),
            record,
            id_token,
        )

    def get_generated_quiz(
        self,
        quiz_id: str,
        user_id: str = "local",
        id_token: str = "",
    ) -> dict[str, Any] | None:
        return self._fs.get_doc(
            self._user_path(user_id, f"generated_quizzes/{quiz_id}"),
            id_token,
        )

    def save_quiz_attempt(
        self,
        cluster_id: int,
        cluster_label: str,
        score: int,
        total: int,
        percentage: float,
        results: list[dict[str, Any]],
        user_id: str = "local",
        id_token: str = "",
    ) -> dict[str, Any]:
        attempt_id = str(uuid.uuid4())
        now = _utc_now_iso()
        attempt = {
            "id": attempt_id,
            "user_id": user_id,
            "cluster_id": int(cluster_id),
            "cluster_label": cluster_label,
            "score": int(score),
            "total": int(total),
            "percentage": float(percentage),
            "results": results,
            "created_at": now,
        }
        self._fs.set_doc(
            self._user_path(user_id, f"quiz_attempts/{attempt_id}"),
            attempt,
            id_token,
        )

        cluster = self.get_cluster(cluster_id, user_id=user_id, id_token=id_token)
        if cluster:
            self._fs.commit_writes(
                [
                    {
                        "update": {
                            "name": self._fs.doc_name(
                                self._user_path(user_id, f"clusters/{cluster_id}")
                            ),
                            "fields": to_firestore_fields(
                                {
                                    "review_count": int(cluster.get("review_count", 0)) + 1,
                                    "last_reviewed_at": now,
                                }
                            ),
                        },
                        "updateMask": {"fieldPaths": ["review_count", "last_reviewed_at"]},
                    }
                ],
                id_token,
            )

        passages = self.get_cluster_passages(cluster_id, user_id=user_id, id_token=id_token)
        self.touch_documents_studied(
            [p.get("doc_id", "") for p in passages],
            user_id=user_id,
            id_token=id_token,
        )
        return attempt

    def get_dashboard_data(
        self,
        user_id: str = "local",
        id_token: str = "",
    ) -> dict[str, Any]:
        documents = self.list_documents(user_id=user_id, id_token=id_token)
        attempts = self._fs.list_collection(self._user_path(user_id, "quiz_attempts"), id_token)
        attempts.sort(key=lambda a: a.get("created_at") or "")
        fc_reviews = self._fs.list_collection(self._user_path(user_id, "flashcard_reviews"), id_token)
        fc_reviews.sort(key=lambda r: r.get("created_at") or "")
        flashcards = self.list_flashcards(user_id=user_id, id_token=id_token)
        notes = self._fs.list_collection(self._user_path(user_id, "notes"), id_token)
        clusters = self.list_clusters_for_quiz(user_id=user_id, id_token=id_token)

        total_chunks = sum(int(d.get("num_chunks", 0)) for d in documents)
        combined = [float(a.get("percentage", 0)) for a in attempts] + [
            float(r.get("percentage", 0)) for r in fc_reviews
        ]
        avg_score = round(sum(combined) / len(combined), 1) if combined else None
        avg_fc = (
            round(sum(float(r.get("percentage", 0)) for r in fc_reviews) / len(fc_reviews), 1)
            if fc_reviews
            else None
        )

        return {
            "summary": {
                "total_documents": len(documents),
                "total_chunks": total_chunks,
                "total_notes": len(notes),
                "total_quizzes": len(attempts),
                "average_quiz_score": avg_score,
                "flashcard_total": len(flashcards),
                "flashcard_reviews": len(fc_reviews),
                "average_flashcard_score": avg_fc,
            },
            "documents": documents,
            "quiz_history": [
                {
                    "id": a.get("id"),
                    "cluster_id": a.get("cluster_id"),
                    "cluster_label": a.get("cluster_label"),
                    "score": a.get("score"),
                    "total": a.get("total"),
                    "percentage": a.get("percentage"),
                    "created_at": a.get("created_at"),
                }
                for a in attempts
            ],
            "flashcard_reviews": [
                {
                    "id": r.get("id"),
                    "card_id": r.get("card_id"),
                    "cluster_id": r.get("cluster_id"),
                    "cluster_label": r.get("cluster_label"),
                    "rating": r.get("rating"),
                    "percentage": r.get("percentage"),
                    "created_at": r.get("created_at"),
                }
                for r in fc_reviews
            ],
            "clusters": clusters,
        }

    # --- Document chunks, Illustrations & Flashcards ---

    def get_document_chunks(
        self,
        doc_id: str,
        user_id: str = "local",
        id_token: str = "",
    ) -> list[dict[str, Any]]:
        raw_chunks = self._fs.list_collection(self._user_path(user_id, "chunks"), id_token)
        clusters = self._fs.list_collection(self._user_path(user_id, "clusters"), id_token)
        label_by_cid = {int(c.get("id") or 0): c.get("label") or "Study Notes" for c in clusters}
        out = [
            {
                "chunk_id": ch.get("chunk_id") or ch.get("id"),
                "doc_id": ch.get("doc_id") or "",
                "source_file": ch.get("source_file") or "",
                "page": int(ch.get("page") or 1),
                "chunk_index": int(ch.get("chunk_index") or 0),
                "cluster_id": int(ch.get("cluster_id") or 0),
                "cluster_label": label_by_cid.get(int(ch.get("cluster_id") or 0), "Study Notes"),
                "text": ch.get("text") or "",
            }
            for ch in raw_chunks
            if ch.get("doc_id") == doc_id
        ]
        out.sort(key=lambda ch: ch["chunk_index"])
        return out

    def get_document_illustrations(
        self,
        doc_id: str,
        user_id: str = "local",
        id_token: str = "",
    ) -> dict[str, Any] | None:
        doc = self._fs.get_doc(
            self._user_path(user_id, f"document_illustrations/{doc_id}"),
            id_token,
        )
        if not doc:
            return None
        payload_json = doc.get("payload_json")
        if payload_json:
            return json.loads(payload_json)
        return None

    def save_document_illustrations(
        self,
        doc_id: str,
        payload: dict[str, Any],
        user_id: str = "local",
        id_token: str = "",
    ) -> dict[str, Any]:
        now = _utc_now_iso()
        self._fs.set_doc(
            self._user_path(user_id, f"document_illustrations/{doc_id}"),
            {
                "user_id": user_id,
                "doc_id": doc_id,
                "payload_json": json.dumps(payload),
                "created_at": now,
            },
            id_token,
        )
        return payload

    def save_flashcards(
        self,
        cards: list[dict[str, Any]],
        user_id: str = "local",
        id_token: str = "",
    ) -> list[dict[str, Any]]:
        now = _utc_now_iso()
        saved: list[dict[str, Any]] = []
        writes: list[dict[str, Any]] = []
        for raw in cards:
            q = str(raw.get("question", "")).strip()
            a = str(raw.get("answer", "")).strip()
            if not q or not a:
                continue
            cid = str(raw.get("id") or uuid.uuid4())
            if cid.startswith("draft-"):
                cid = str(uuid.uuid4())
            record = {
                "id": cid,
                "user_id": user_id,
                "doc_id": str(raw.get("doc_id") or ""),
                "chunk_id": str(raw.get("chunk_id") or ""),
                "cluster_id": int(raw.get("cluster_id") or 0),
                "cluster_label": str(raw.get("cluster_label") or "Study Notes"),
                "source_file": str(raw.get("source_file") or ""),
                "page": int(raw.get("page") or 1),
                "question": q,
                "answer": a,
                "source_passage": str(raw.get("source_passage") or ""),
                "ease_factor": float(raw.get("ease_factor") or 2.5),
                "interval_days": float(raw.get("interval_days") or 0.0),
                "repetitions": int(raw.get("repetitions") or 0),
                "lapses": int(raw.get("lapses") or 0),
                "last_rating": raw.get("last_rating"),
                "last_reviewed_at": raw.get("last_reviewed_at"),
                "next_review_at": raw.get("next_review_at"),
                "created_at": str(raw.get("created_at") or now),
            }
            writes.append(
                {
                    "update": {
                        "name": self._fs.doc_name(self._user_path(user_id, f"flashcards/{cid}")),
                        "fields": to_firestore_fields(record),
                    }
                }
            )
            saved.append(record)
        if writes:
            self._fs.commit_writes(writes, id_token)
        return saved

    def list_flashcards(
        self,
        cluster_id: int | None = None,
        doc_id: str | None = None,
        user_id: str = "local",
        id_token: str = "",
    ) -> list[dict[str, Any]]:
        raw = self._fs.list_collection(self._user_path(user_id, "flashcards"), id_token)
        out = []
        for c in raw:
            if cluster_id is not None and int(c.get("cluster_id", -1)) != int(cluster_id):
                continue
            if doc_id and c.get("doc_id") != doc_id:
                continue
            out.append(c)
        out.sort(key=lambda c: c.get("created_at") or "", reverse=True)
        return out

    def get_flashcard(
        self,
        card_id: str,
        user_id: str = "local",
        id_token: str = "",
    ) -> dict[str, Any] | None:
        return self._fs.get_doc(self._user_path(user_id, f"flashcards/{card_id}"), id_token)

    def update_flashcard(
        self,
        card_id: str,
        question: str,
        answer: str,
        user_id: str = "local",
        id_token: str = "",
    ) -> dict[str, Any] | None:
        card = self.get_flashcard(card_id, user_id=user_id, id_token=id_token)
        if not card:
            return None
        self._fs.commit_writes(
            [
                {
                    "update": {
                        "name": self._fs.doc_name(
                            self._user_path(user_id, f"flashcards/{card_id}")
                        ),
                        "fields": to_firestore_fields(
                            {"question": question.strip(), "answer": answer.strip()}
                        ),
                    },
                    "updateMask": {"fieldPaths": ["question", "answer"]},
                }
            ],
            id_token,
        )
        return self.get_flashcard(card_id, user_id=user_id, id_token=id_token)

    def delete_flashcard(
        self,
        card_id: str,
        user_id: str = "local",
        id_token: str = "",
    ) -> bool:
        card = self.get_flashcard(card_id, user_id=user_id, id_token=id_token)
        if not card:
            return False
        self._fs.delete_doc(self._user_path(user_id, f"flashcards/{card_id}"), id_token)
        return True

    def record_flashcard_review(
        self,
        card_id: str,
        rating: int,
        schedule: dict[str, Any],
        score_pct: float,
        user_id: str = "local",
        id_token: str = "",
    ) -> dict[str, Any] | None:
        card = self.get_flashcard(card_id, user_id=user_id, id_token=id_token)
        if not card:
            return None
        review_id = str(uuid.uuid4())
        now = schedule.get("last_reviewed_at") or _utc_now_iso()
        cid = int(card.get("cluster_id") or 0)
        writes: list[dict[str, Any]] = [
            {
                "update": {
                    "name": self._fs.doc_name(self._user_path(user_id, f"flashcards/{card_id}")),
                    "fields": to_firestore_fields(
                        {
                            "ease_factor": schedule["ease_factor"],
                            "interval_days": schedule["interval_days"],
                            "repetitions": schedule["repetitions"],
                            "lapses": schedule["lapses"],
                            "last_rating": int(rating),
                            "last_reviewed_at": now,
                            "next_review_at": schedule["next_review_at"],
                        }
                    ),
                },
                "updateMask": {
                    "fieldPaths": [
                        "ease_factor",
                        "interval_days",
                        "repetitions",
                        "lapses",
                        "last_rating",
                        "last_reviewed_at",
                        "next_review_at",
                    ]
                },
            },
            {
                "update": {
                    "name": self._fs.doc_name(
                        self._user_path(user_id, f"flashcard_reviews/{review_id}")
                    ),
                    "fields": to_firestore_fields(
                        {
                            "id": review_id,
                            "user_id": user_id,
                            "card_id": card_id,
                            "cluster_id": cid,
                            "cluster_label": card.get("cluster_label") or "Study Notes",
                            "rating": int(rating),
                            "percentage": float(score_pct),
                            "created_at": now,
                        }
                    ),
                }
            },
        ]
        cluster = self.get_cluster(cid, user_id=user_id, id_token=id_token)
        if cluster:
            writes.append(
                {
                    "update": {
                        "name": self._fs.doc_name(self._user_path(user_id, f"clusters/{cid}")),
                        "fields": to_firestore_fields(
                            {
                                "review_count": int(cluster.get("review_count", 0)) + 1,
                                "last_reviewed_at": now,
                            }
                        ),
                    },
                    "updateMask": {"fieldPaths": ["review_count", "last_reviewed_at"]},
                }
            )
        self._fs.commit_writes(writes, id_token)
        if card.get("doc_id"):
            self.touch_documents_studied([card["doc_id"]], user_id=user_id, id_token=id_token)
        return self.get_flashcard(card_id, user_id=user_id, id_token=id_token)
