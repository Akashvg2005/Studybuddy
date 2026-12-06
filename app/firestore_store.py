"""Cloud Firestore persistence paired with user-scoped Chroma vector search."""

from __future__ import annotations

import os
from pathlib import Path
from typing import Any
import uuid

import chromadb
import httpx

from app.cluster import ClusteringResult
from app.ingest import TextChunk
from app.store import COLLECTION_NAME, utc_now_iso

FIRESTORE_API_ROOT = "https://firestore.googleapis.com/v1"
BATCH_SIZE = 400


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
        self.doc_root = (
            f"projects/{project_id}/databases/{database_id}/documents"
        )
        self.base_url = f"{FIRESTORE_API_ROOT}/{self.doc_root}"
        self.commit_url = f"{FIRESTORE_API_ROOT}/projects/{project_id}/databases/{database_id}/documents:commit"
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
    """User-scoped Cloud Firestore store paired with Chroma vector search."""

    def __init__(
        self,
        project_id: str,
        data_dir: str | Path | None = None,
        firestore_client: FirestoreRestClient | None = None,
    ) -> None:
        base = Path(data_dir or os.environ.get("STUDYBUDDY_DATA_DIR", "./data"))
        self.data_dir = base
        self.uploads_dir = self.data_dir / "uploads"
        self.chroma_dir = self.data_dir / "chroma"
        self.uploads_dir.mkdir(parents=True, exist_ok=True)
        self.chroma_dir.mkdir(parents=True, exist_ok=True)

        self._chroma_client = chromadb.PersistentClient(path=str(self.chroma_dir))
        self._collection = self._chroma_client.get_or_create_collection(
            name=COLLECTION_NAME,
            metadata={"hnsw:space": "cosine"},
        )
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
        now = utc_now_iso()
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

        for cid, c in zip(chunk_ids, chunks):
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

        if chunks:
            metadatas = [
                {
                    "user_id": user_id,
                    "doc_id": doc_id,
                    "source_file": filename,
                    "page": int(c.page),
                    "chunk_index": int(c.chunk_index),
                    "topic_cluster": 0,
                }
                for c in chunks
            ]
            self._collection.upsert(
                ids=chunk_ids,
                embeddings=embeddings,
                documents=[c.text for c in chunks],
                metadatas=metadatas,
            )

        # Clean up local upload scratch file after ingest so large uploads don't fill disk.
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
        writes: list[dict[str, Any]] = [
            {"delete": self._fs.doc_name(self._user_path(user_id, f"documents/{doc_id}"))}
        ]
        for ch in all_chunks:
            if ch.get("doc_id") == doc_id:
                cid = ch.get("chunk_id") or ch.get("id")
                writes.append(
                    {"delete": self._fs.doc_name(self._user_path(user_id, f"chunks/{cid}"))}
                )
        self._fs.commit_writes(writes, id_token)

        try:
            self._collection.delete(where={"$and": [{"user_id": user_id}, {"doc_id": doc_id}]})
        except Exception:
            pass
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
        now = utc_now_iso()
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
        self._fs.commit_writes(writes, id_token)

    def get_all_chunks_for_clustering(
        self,
        user_id: str = "local",
        id_token: str = "",
    ) -> tuple[list[str], list[str], list[list[float]], list[dict[str, Any]]]:
        data = self._collection.get(
            where={"user_id": user_id},
            include=["embeddings", "documents", "metadatas"],
        )
        ids = list(data.get("ids") or [])
        if not ids:
            return [], [], [], []
        docs = list(data.get("documents") or [])
        raw_embs = data.get("embeddings")
        embs = [list(map(float, e)) for e in raw_embs] if raw_embs is not None else []
        metas = list(data.get("metadatas") or [])
        return ids, docs, embs, metas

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
                    "updateMask": {
                        "fieldPaths": ["cluster_id", "x", "y", "z", "neighbors"]
                    },
                }
            )

        self._fs.commit_writes(writes, id_token)

        updated_metas: list[dict[str, Any]] = []
        for idx, meta in enumerate(metadatas):
            m = dict(meta or {})
            m["user_id"] = user_id
            m["topic_cluster"] = int(result.labels[idx])
            updated_metas.append(m)
        self._collection.update(ids=chunk_ids, metadatas=updated_metas)

    def query_similar(
        self,
        query_embedding: list[float],
        top_k: int = 5,
        user_id: str = "local",
        id_token: str = "",
    ) -> list[dict[str, Any]]:
        user_items = self._collection.get(where={"user_id": user_id}, include=[])
        user_total = len(user_items.get("ids") or [])
        if user_total == 0:
            return []

        n_results = max(1, min(top_k, user_total))
        res = self._collection.query(
            query_embeddings=[query_embedding],
            n_results=n_results,
            where={"user_id": user_id},
            include=["documents", "metadatas", "distances"],
        )

        ids = (res.get("ids") or [[]])[0]
        docs = (res.get("documents") or [[]])[0]
        metas = (res.get("metadatas") or [[]])[0]
        dists = (res.get("distances") or [[]])[0]

        clusters = self._fs.list_collection(self._user_path(user_id, "clusters"), id_token)
        cluster_map = {int(c["id"]): c for c in clusters}

        results: list[dict[str, Any]] = []
        for cid, text, meta, dist in zip(ids, docs, metas, dists):
            m = meta or {}
            cluster_id = int(m.get("topic_cluster", 0))
            c_info = cluster_map.get(cluster_id, {})
            similarity = max(0.0, min(1.0, 1.0 - float(dist)))
            results.append(
                {
                    "chunk_id": cid,
                    "doc_id": m.get("doc_id", ""),
                    "source_file": m.get("source_file", "unknown"),
                    "page": int(m.get("page", 1)),
                    "chunk_index": int(m.get("chunk_index", 0)),
                    "topic_cluster": cluster_id,
                    "cluster_label": c_info.get("label", f"Cluster {cluster_id}"),
                    "cluster_color": c_info.get("color", "#4cc9f0"),
                    "text": text,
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
                "color": c.get("color", "#4cc9f0"),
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
                    "color": c_info.get("color", "#4cc9f0"),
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
            "cluster_color": cluster.get("color", "#4cc9f0"),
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
                "color": c.get("color", "#4cc9f0"),
                "chunk_count": int(c.get("chunk_count", 0)),
                "last_reviewed_at": c.get("last_reviewed_at"),
                "review_count": int(c.get("review_count", 0)),
            }
            for c in raw
            if int(c.get("chunk_count", 0)) > 0
        ]
        clusters.sort(
            key=lambda c: (c["review_count"], c["last_reviewed_at"] or "", c["id"])
        )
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
            "color": c.get("color", "#4cc9f0"),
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
        now = utc_now_iso()
        note_doc = {
            "id": note_id,
            "user_id": user_id,
            "question": question,
            "answer": answer,
            "used_llm": bool(used_llm),
            "citations": citations,
            "created_at": now,
        }
        self._fs.set_doc(self._user_path(user_id, f"notes/{note_id}"), note_doc, id_token)
        self.touch_documents_studied(
            [c.get("doc_id", "") for c in citations],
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
            "created_at": utc_now_iso(),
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
        now = utc_now_iso()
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
                        "updateMask": {
                            "fieldPaths": ["review_count", "last_reviewed_at"]
                        },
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
        notes = self._fs.list_collection(self._user_path(user_id, "notes"), id_token)
        clusters = self.list_clusters_for_quiz(user_id=user_id, id_token=id_token)

        total_chunks = sum(int(d.get("num_chunks", 0)) for d in documents)
        avg_score = (
            round(sum(float(a.get("percentage", 0)) for a in attempts) / len(attempts), 1)
            if attempts
            else None
        )

        return {
            "summary": {
                "total_documents": len(documents),
                "total_chunks": total_chunks,
                "total_notes": len(notes),
                "total_quizzes": len(attempts),
                "average_quiz_score": avg_score,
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
            "clusters": clusters,
        }
