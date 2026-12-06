"""Persistence layer combining Chroma (vectors) and SQLite (metadata, notes, quizzes)."""

from __future__ import annotations

import json
import os
import sqlite3
import uuid
from contextlib import contextmanager
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Iterator

import chromadb

from app.cluster import ClusteringResult
from app.ingest import TextChunk

COLLECTION_NAME = "studybuddy_chunks"


def utc_now_iso() -> str:
    """Return current UTC timestamp in ISO-8601 format."""
    return datetime.now(timezone.utc).isoformat()


class StudyStore:
    """Unified local storage under ``./data/`` (uploads, Chroma DB, SQLite)."""

    def __init__(self, data_dir: str | Path | None = None) -> None:
        base = Path(data_dir or os.environ.get("STUDYBUDDY_DATA_DIR", "./data"))
        self.data_dir = base
        self.uploads_dir = self.data_dir / "uploads"
        self.chroma_dir = self.data_dir / "chroma"
        self.db_path = self.data_dir / "studybuddy.db"

        self.uploads_dir.mkdir(parents=True, exist_ok=True)
        self.chroma_dir.mkdir(parents=True, exist_ok=True)

        self._chroma_client = chromadb.PersistentClient(path=str(self.chroma_dir))
        self._collection = self._chroma_client.get_or_create_collection(
            name=COLLECTION_NAME,
            metadata={"hnsw:space": "cosine"},
        )
        self._init_db()

    @contextmanager
    def _connect(self) -> Iterator[sqlite3.Connection]:
        conn = sqlite3.connect(str(self.db_path), check_same_thread=False)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA journal_mode=WAL;")
        conn.execute("PRAGMA foreign_keys=ON;")
        try:
            yield conn
            conn.commit()
        finally:
            conn.close()

    def _init_db(self) -> None:
        with self._connect() as conn:
            conn.executescript(
                """
                CREATE TABLE IF NOT EXISTS documents (
                    id TEXT PRIMARY KEY,
                    user_id TEXT NOT NULL DEFAULT 'local',
                    filename TEXT NOT NULL,
                    file_type TEXT NOT NULL,
                    file_path TEXT NOT NULL,
                    num_chunks INTEGER NOT NULL DEFAULT 0,
                    uploaded_at TEXT NOT NULL,
                    last_studied_at TEXT
                );

                CREATE TABLE IF NOT EXISTS clusters (
                    user_id TEXT NOT NULL DEFAULT 'local',
                    id INTEGER NOT NULL,
                    label TEXT NOT NULL,
                    keywords_json TEXT NOT NULL,
                    color TEXT NOT NULL,
                    center_x REAL NOT NULL DEFAULT 0.0,
                    center_y REAL NOT NULL DEFAULT 0.0,
                    center_z REAL NOT NULL DEFAULT 0.0,
                    chunk_count INTEGER NOT NULL DEFAULT 0,
                    last_reviewed_at TEXT,
                    review_count INTEGER NOT NULL DEFAULT 0,
                    PRIMARY KEY (user_id, id)
                );

                CREATE TABLE IF NOT EXISTS chunk_coords (
                    chunk_id TEXT PRIMARY KEY,
                    user_id TEXT NOT NULL DEFAULT 'local',
                    doc_id TEXT NOT NULL,
                    source_file TEXT NOT NULL,
                    page INTEGER NOT NULL,
                    chunk_index INTEGER NOT NULL,
                    cluster_id INTEGER NOT NULL DEFAULT 0,
                    x REAL NOT NULL DEFAULT 0.0,
                    y REAL NOT NULL DEFAULT 0.0,
                    z REAL NOT NULL DEFAULT 0.0,
                    neighbors_json TEXT NOT NULL DEFAULT '[]',
                    text TEXT NOT NULL,
                    FOREIGN KEY (doc_id) REFERENCES documents(id) ON DELETE CASCADE
                );

                CREATE TABLE IF NOT EXISTS notes (
                    id TEXT PRIMARY KEY,
                    user_id TEXT NOT NULL DEFAULT 'local',
                    question TEXT NOT NULL,
                    answer TEXT NOT NULL,
                    used_llm INTEGER NOT NULL DEFAULT 0,
                    citations_json TEXT NOT NULL,
                    created_at TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS note_chunks (
                    note_id TEXT NOT NULL,
                    chunk_id TEXT NOT NULL,
                    score REAL,
                    PRIMARY KEY (note_id, chunk_id),
                    FOREIGN KEY (note_id) REFERENCES notes(id) ON DELETE CASCADE
                );

                CREATE TABLE IF NOT EXISTS generated_quizzes (
                    id TEXT PRIMARY KEY,
                    user_id TEXT NOT NULL DEFAULT 'local',
                    cluster_id INTEGER NOT NULL,
                    cluster_label TEXT NOT NULL,
                    questions_json TEXT NOT NULL,
                    created_at TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS quiz_attempts (
                    id TEXT PRIMARY KEY,
                    user_id TEXT NOT NULL DEFAULT 'local',
                    cluster_id INTEGER NOT NULL,
                    cluster_label TEXT NOT NULL,
                    score INTEGER NOT NULL,
                    total INTEGER NOT NULL,
                    percentage REAL NOT NULL,
                    results_json TEXT NOT NULL,
                    created_at TEXT NOT NULL
                );
                """
            )

            # Migrate pre-auth databases cleanly if user_id column was absent.
            for table in (
                "documents",
                "chunk_coords",
                "notes",
                "generated_quizzes",
                "quiz_attempts",
            ):
                cols = {r["name"] for r in conn.execute(f"PRAGMA table_info({table})").fetchall()}
                if "user_id" not in cols:
                    conn.execute(
                        f"ALTER TABLE {table} ADD COLUMN user_id TEXT NOT NULL DEFAULT 'local'"
                    )

            cluster_cols = {
                r["name"] for r in conn.execute("PRAGMA table_info(clusters)").fetchall()
            }
            if "user_id" not in cluster_cols:
                conn.executescript(
                    """
                    CREATE TABLE clusters_v2 (
                        user_id TEXT NOT NULL DEFAULT 'local',
                        id INTEGER NOT NULL,
                        label TEXT NOT NULL,
                        keywords_json TEXT NOT NULL,
                        color TEXT NOT NULL,
                        center_x REAL NOT NULL DEFAULT 0.0,
                        center_y REAL NOT NULL DEFAULT 0.0,
                        center_z REAL NOT NULL DEFAULT 0.0,
                        chunk_count INTEGER NOT NULL DEFAULT 0,
                        last_reviewed_at TEXT,
                        review_count INTEGER NOT NULL DEFAULT 0,
                        PRIMARY KEY (user_id, id)
                    );
                    INSERT INTO clusters_v2 (
                        user_id, id, label, keywords_json, color,
                        center_x, center_y, center_z, chunk_count,
                        last_reviewed_at, review_count
                    )
                    SELECT 'local', id, label, keywords_json, color,
                           center_x, center_y, center_z, chunk_count,
                           last_reviewed_at, review_count
                    FROM clusters;
                    DROP TABLE clusters;
                    ALTER TABLE clusters_v2 RENAME TO clusters;
                    """
                )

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
        """Persist document metadata, chunk text, and embeddings to SQLite and Chroma."""
        now = utc_now_iso()
        chunk_ids = [f"{doc_id}:{c.chunk_index}" for c in chunks]

        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO documents (
                    id, user_id, filename, file_type, file_path,
                    num_chunks, uploaded_at, last_studied_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, NULL)
                """,
                (doc_id, user_id, filename, file_type, str(file_path), len(chunks), now),
            )
            conn.executemany(
                """
                INSERT INTO chunk_coords (
                    chunk_id, user_id, doc_id, source_file, page, chunk_index, cluster_id,
                    x, y, z, neighbors_json, text
                )
                VALUES (?, ?, ?, ?, ?, ?, 0, 0.0, 0.0, 0.0, '[]', ?)
                """,
                [
                    (cid, user_id, doc_id, filename, c.page, c.chunk_index, c.text)
                    for cid, c in zip(chunk_ids, chunks)
                ],
            )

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

        return {
            "id": doc_id,
            "filename": filename,
            "file_type": file_type,
            "num_chunks": len(chunks),
            "uploaded_at": now,
            "last_studied_at": None,
        }

    def delete_document(
        self,
        doc_id: str,
        user_id: str = "local",
        id_token: str = "",
    ) -> bool:
        """Delete a document, its stored upload file, and its chunks."""
        with self._connect() as conn:
            row = conn.execute(
                "SELECT file_path FROM documents WHERE id = ? AND user_id = ?",
                (doc_id, user_id),
            ).fetchone()
            if not row:
                return False
            file_path = Path(row["file_path"])
            conn.execute(
                "DELETE FROM note_chunks WHERE chunk_id IN (SELECT chunk_id FROM chunk_coords WHERE doc_id = ? AND user_id = ?)",
                (doc_id, user_id),
            )
            conn.execute(
                "DELETE FROM documents WHERE id = ? AND user_id = ?",
                (doc_id, user_id),
            )

        try:
            self._collection.delete(where={"$and": [{"user_id": user_id}, {"doc_id": doc_id}]})
        except Exception:
            try:
                self._collection.delete(where={"doc_id": doc_id})
            except Exception:
                pass

        if file_path.exists():
            try:
                file_path.unlink()
            except OSError:
                pass
        return True

    def list_documents(self, user_id: str = "local", id_token: str = "") -> list[dict[str, Any]]:
        """Return all uploaded documents ordered newest first."""
        with self._connect() as conn:
            rows = conn.execute(
                """
                SELECT id, filename, file_type, num_chunks, uploaded_at, last_studied_at
                FROM documents
                WHERE user_id = ?
                ORDER BY uploaded_at DESC
                """,
                (user_id,),
            ).fetchall()
        return [dict(r) for r in rows]

    def touch_documents_studied(
        self,
        doc_ids: list[str],
        user_id: str = "local",
        id_token: str = "",
    ) -> None:
        """Update ``last_studied_at`` for the given document IDs."""
        unique_ids = [d for d in set(doc_ids) if d]
        if not unique_ids:
            return
        now = utc_now_iso()
        placeholders = ",".join("?" for _ in unique_ids)
        with self._connect() as conn:
            conn.execute(
                f"UPDATE documents SET last_studied_at = ? WHERE user_id = ? AND id IN ({placeholders})",
                [now, user_id, *unique_ids],
            )

    def get_all_chunks_for_clustering(
        self,
        user_id: str = "local",
        id_token: str = "",
    ) -> tuple[list[str], list[str], list[list[float]], list[dict[str, Any]]]:
        """Load chunk IDs, texts, embeddings, and metadata for ``user_id`` from Chroma."""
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
        """Persist updated topic clusters, 3D coordinates, and neighbor links."""
        if not chunk_ids:
            with self._connect() as conn:
                conn.execute("DELETE FROM clusters WHERE user_id = ?", (user_id,))
            return

        with self._connect() as conn:
            existing_rows = conn.execute(
                "SELECT label, review_count, last_reviewed_at FROM clusters WHERE user_id = ?",
                (user_id,),
            ).fetchall()
            prior_reviews = {
                r["label"]: (r["review_count"], r["last_reviewed_at"]) for r in existing_rows
            }

            conn.execute("DELETE FROM clusters WHERE user_id = ?", (user_id,))
            for c in result.clusters:
                review_count, last_reviewed = prior_reviews.get(c.label, (0, None))
                conn.execute(
                    """
                    INSERT INTO clusters (
                        user_id, id, label, keywords_json, color,
                        center_x, center_y, center_z, chunk_count,
                        last_reviewed_at, review_count
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        user_id,
                        c.cluster_id,
                        c.label,
                        json.dumps(c.keywords),
                        c.color,
                        c.center[0],
                        c.center[1],
                        c.center[2],
                        c.chunk_count,
                        last_reviewed,
                        review_count,
                    ),
                )

            for idx, cid in enumerate(chunk_ids):
                cluster_id = int(result.labels[idx])
                xyz = result.coords[idx]
                nbrs = result.neighbors.get(cid, [])
                conn.execute(
                    """
                    UPDATE chunk_coords
                    SET cluster_id = ?, x = ?, y = ?, z = ?, neighbors_json = ?
                    WHERE chunk_id = ? AND user_id = ?
                    """,
                    (
                        cluster_id,
                        float(xyz[0]),
                        float(xyz[1]),
                        float(xyz[2]),
                        json.dumps(nbrs),
                        cid,
                        user_id,
                    ),
                )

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
        """Retrieve the top-k most similar chunks for ``user_id`` from Chroma."""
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

        with self._connect() as conn:
            cluster_rows = conn.execute(
                "SELECT id, label, color FROM clusters WHERE user_id = ?",
                (user_id,),
            ).fetchall()
        cluster_map = {r["id"]: dict(r) for r in cluster_rows}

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
        """Return 3D nodes, cluster labels/colors, and deduplicated neighbor edges."""
        with self._connect() as conn:
            cluster_rows = conn.execute(
                """
                SELECT id, label, keywords_json, color, center_x, center_y, center_z,
                       chunk_count, last_reviewed_at, review_count
                FROM clusters
                WHERE user_id = ?
                ORDER BY id ASC
                """,
                (user_id,),
            ).fetchall()
            node_rows = conn.execute(
                """
                SELECT chunk_id, doc_id, source_file, page, chunk_index,
                       cluster_id, x, y, z, neighbors_json, text
                FROM chunk_coords
                WHERE user_id = ?
                ORDER BY source_file ASC, chunk_index ASC
                """,
                (user_id,),
            ).fetchall()

        clusters = [
            {
                "id": r["id"],
                "label": r["label"],
                "keywords": json.loads(r["keywords_json"]),
                "color": r["color"],
                "center": [r["center_x"], r["center_y"], r["center_z"]],
                "chunk_count": r["chunk_count"],
                "last_reviewed_at": r["last_reviewed_at"],
                "review_count": r["review_count"],
            }
            for r in cluster_rows
        ]
        cluster_map = {c["id"]: c for c in clusters}

        nodes: list[dict[str, Any]] = []
        edge_set: set[tuple[str, str]] = set()
        for r in node_rows:
            cid = r["chunk_id"]
            nbrs = json.loads(r["neighbors_json"] or "[]")
            for nbr in nbrs:
                pair = (cid, nbr) if cid < nbr else (nbr, cid)
                edge_set.add(pair)
            c_info = cluster_map.get(r["cluster_id"], {})
            snippet = " ".join(r["text"].split())
            if len(snippet) > 160:
                snippet = snippet[:157].rstrip() + "..."
            nodes.append(
                {
                    "chunk_id": cid,
                    "doc_id": r["doc_id"],
                    "source_file": r["source_file"],
                    "page": r["page"],
                    "chunk_index": r["chunk_index"],
                    "cluster_id": r["cluster_id"],
                    "cluster_label": c_info.get("label", f"Cluster {r['cluster_id']}"),
                    "color": c_info.get("color", "#4cc9f0"),
                    "x": r["x"],
                    "y": r["y"],
                    "z": r["z"],
                    "preview": snippet,
                    "text": r["text"],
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
        """Return full chunk text, metadata, and questions that retrieved this chunk."""
        with self._connect() as conn:
            row = conn.execute(
                """
                SELECT cc.chunk_id, cc.doc_id, cc.source_file, cc.page, cc.chunk_index,
                       cc.cluster_id, cc.text,
                       c.label AS cluster_label, c.color AS cluster_color
                FROM chunk_coords cc
                LEFT JOIN clusters c ON c.id = cc.cluster_id AND c.user_id = cc.user_id
                WHERE cc.chunk_id = ? AND cc.user_id = ?
                """,
                (chunk_id, user_id),
            ).fetchone()
            if not row:
                return None

            question_rows = conn.execute(
                """
                SELECT n.id, n.question, n.answer, n.created_at, nc.score
                FROM note_chunks nc
                JOIN notes n ON n.id = nc.note_id
                WHERE nc.chunk_id = ? AND n.user_id = ?
                ORDER BY n.created_at DESC
                """,
                (chunk_id, user_id),
            ).fetchall()

        self.touch_documents_studied([row["doc_id"]], user_id=user_id)
        detail = dict(row)
        detail["questions"] = [dict(q) for q in question_rows]
        return detail

    def list_clusters_for_quiz(
        self,
        user_id: str = "local",
        id_token: str = "",
    ) -> list[dict[str, Any]]:
        """Return clusters ordered with the least-reviewed clusters first."""
        with self._connect() as conn:
            rows = conn.execute(
                """
                SELECT id, label, keywords_json, color, chunk_count,
                       last_reviewed_at, review_count
                FROM clusters
                WHERE user_id = ? AND chunk_count > 0
                ORDER BY review_count ASC, COALESCE(last_reviewed_at, '') ASC, id ASC
                """,
                (user_id,),
            ).fetchall()
        return [
            {
                "id": r["id"],
                "label": r["label"],
                "keywords": json.loads(r["keywords_json"]),
                "color": r["color"],
                "chunk_count": r["chunk_count"],
                "last_reviewed_at": r["last_reviewed_at"],
                "review_count": r["review_count"],
            }
            for r in rows
        ]

    def get_cluster(
        self,
        cluster_id: int,
        user_id: str = "local",
        id_token: str = "",
    ) -> dict[str, Any] | None:
        """Fetch a single cluster record by ID."""
        with self._connect() as conn:
            row = conn.execute(
                """
                SELECT id, label, keywords_json, color, chunk_count,
                       last_reviewed_at, review_count
                FROM clusters
                WHERE id = ? AND user_id = ?
                """,
                (cluster_id, user_id),
            ).fetchone()
        if not row:
            return None
        return {
            "id": row["id"],
            "label": row["label"],
            "keywords": json.loads(row["keywords_json"]),
            "color": row["color"],
            "chunk_count": row["chunk_count"],
            "last_reviewed_at": row["last_reviewed_at"],
            "review_count": row["review_count"],
        }

    def get_cluster_passages(
        self,
        cluster_id: int,
        user_id: str = "local",
        id_token: str = "",
    ) -> list[dict[str, Any]]:
        """Return all chunk passages assigned to ``cluster_id``."""
        with self._connect() as conn:
            rows = conn.execute(
                """
                SELECT chunk_id, doc_id, source_file, page, chunk_index, text
                FROM chunk_coords
                WHERE cluster_id = ? AND user_id = ?
                ORDER BY source_file ASC, chunk_index ASC
                """,
                (cluster_id, user_id),
            ).fetchall()
        return [dict(r) for r in rows]

    def save_note(
        self,
        question: str,
        answer: str,
        citations: list[dict[str, Any]],
        used_llm: bool,
        user_id: str = "local",
        id_token: str = "",
    ) -> dict[str, Any]:
        """Save a Q&A pair as a study note and link retrieved chunks."""
        note_id = str(uuid.uuid4())
        now = utc_now_iso()
        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO notes (id, user_id, question, answer, used_llm, citations_json, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (note_id, user_id, question, answer, 1 if used_llm else 0, json.dumps(citations), now),
            )
            for cit in citations:
                chunk_id = cit.get("chunk_id")
                if chunk_id:
                    conn.execute(
                        """
                        INSERT OR IGNORE INTO note_chunks (note_id, chunk_id, score)
                        VALUES (?, ?, ?)
                        """,
                        (note_id, chunk_id, cit.get("score")),
                    )

        self.touch_documents_studied([c.get("doc_id", "") for c in citations], user_id=user_id)
        return {
            "id": note_id,
            "question": question,
            "answer": answer,
            "used_llm": used_llm,
            "citations": citations,
            "created_at": now,
        }

    def list_notes(
        self,
        limit: int = 50,
        user_id: str = "local",
        id_token: str = "",
    ) -> list[dict[str, Any]]:
        """List saved Q&A notes ordered newest first."""
        with self._connect() as conn:
            rows = conn.execute(
                """
                SELECT id, question, answer, used_llm, citations_json, created_at
                FROM notes
                WHERE user_id = ?
                ORDER BY created_at DESC
                LIMIT ?
                """,
                (user_id, limit),
            ).fetchall()
        return [
            {
                "id": r["id"],
                "question": r["question"],
                "answer": r["answer"],
                "used_llm": bool(r["used_llm"]),
                "citations": json.loads(r["citations_json"]),
                "created_at": r["created_at"],
            }
            for r in rows
        ]

    def save_generated_quiz(
        self,
        quiz_id: str,
        cluster_id: int,
        cluster_label: str,
        questions: list[dict[str, Any]],
        user_id: str = "local",
        id_token: str = "",
    ) -> None:
        """Persist generated quiz questions until the user submits answers."""
        now = utc_now_iso()
        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO generated_quizzes (id, user_id, cluster_id, cluster_label, questions_json, created_at)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (quiz_id, user_id, cluster_id, cluster_label, json.dumps(questions), now),
            )

    def get_generated_quiz(
        self,
        quiz_id: str,
        user_id: str = "local",
        id_token: str = "",
    ) -> dict[str, Any] | None:
        """Retrieve a generated quiz by ID."""
        with self._connect() as conn:
            row = conn.execute(
                """
                SELECT id, cluster_id, cluster_label, questions_json, created_at
                FROM generated_quizzes
                WHERE id = ? AND user_id = ?
                """,
                (quiz_id, user_id),
            ).fetchone()
        if not row:
            return None
        return {
            "id": row["id"],
            "cluster_id": row["cluster_id"],
            "cluster_label": row["cluster_label"],
            "questions": json.loads(row["questions_json"]),
            "created_at": row["created_at"],
        }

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
        """Record a scored quiz attempt and increment the cluster review count."""
        attempt_id = str(uuid.uuid4())
        now = utc_now_iso()
        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO quiz_attempts (
                    id, user_id, cluster_id, cluster_label, score, total, percentage, results_json, created_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    attempt_id,
                    user_id,
                    cluster_id,
                    cluster_label,
                    score,
                    total,
                    percentage,
                    json.dumps(results),
                    now,
                ),
            )
            conn.execute(
                """
                UPDATE clusters
                SET review_count = review_count + 1, last_reviewed_at = ?
                WHERE id = ? AND user_id = ?
                """,
                (now, cluster_id, user_id),
            )
            doc_rows = conn.execute(
                "SELECT DISTINCT doc_id FROM chunk_coords WHERE cluster_id = ? AND user_id = ?",
                (cluster_id, user_id),
            ).fetchall()

        self.touch_documents_studied([r["doc_id"] for r in doc_rows], user_id=user_id)
        return {
            "id": attempt_id,
            "cluster_id": cluster_id,
            "cluster_label": cluster_label,
            "score": score,
            "total": total,
            "percentage": percentage,
            "results": results,
            "created_at": now,
        }

    def get_dashboard_data(
        self,
        user_id: str = "local",
        id_token: str = "",
    ) -> dict[str, Any]:
        """Return documents, quiz history, clusters, and aggregate study metrics."""
        documents = self.list_documents(user_id=user_id)
        with self._connect() as conn:
            attempt_rows = conn.execute(
                """
                SELECT id, cluster_id, cluster_label, score, total, percentage, created_at
                FROM quiz_attempts
                WHERE user_id = ?
                ORDER BY created_at ASC
                """,
                (user_id,),
            ).fetchall()
            notes_count = conn.execute(
                "SELECT COUNT(*) FROM notes WHERE user_id = ?",
                (user_id,),
            ).fetchone()[0]

        clusters = self.list_clusters_for_quiz(user_id=user_id)
        attempts = [dict(r) for r in attempt_rows]
        total_chunks = sum(d["num_chunks"] for d in documents)
        avg_score = (
            round(sum(a["percentage"] for a in attempts) / len(attempts), 1)
            if attempts
            else None
        )

        return {
            "summary": {
                "total_documents": len(documents),
                "total_chunks": total_chunks,
                "total_notes": notes_count,
                "total_quizzes": len(attempts),
                "average_quiz_score": avg_score,
            },
            "documents": documents,
            "quiz_history": attempts,
            "clusters": clusters,
        }
