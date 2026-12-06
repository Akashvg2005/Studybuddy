"""Unit tests for Firebase Auth enforcement, Firestore serialization, and user isolation."""

from pathlib import Path
from typing import Any

from fastapi.testclient import TestClient

from app.auth import AuthUser
from app.firestore_store import (
    FirestoreStudyStore,
    from_firestore_doc,
    from_firestore_value,
    to_firestore_fields,
    to_firestore_value,
)
from app.ingest import TextChunk
from app.llm import FallbackLLMClient
from app.main import create_app
from app.store import StudyStore
from tests.test_retrieval import DeterministicKeywordEmbedder


class InMemoryFirestoreClient:
    """In-memory mock of FirestoreRestClient supporting commit batches and listing."""

    def __init__(self, project_id: str = "test-project") -> None:
        self.project_id = project_id
        self.doc_root = f"projects/{project_id}/databases/(default)/documents"
        self.docs: dict[str, dict[str, Any]] = {}

    def doc_name(self, rel_path: str) -> str:
        return f"{self.doc_root}/{rel_path.lstrip('/')}"

    def _strip_root(self, full_name: str) -> str:
        prefix = f"{self.doc_root}/"
        return full_name[len(prefix) :] if full_name.startswith(prefix) else full_name

    def get_doc(self, rel_path: str, id_token: str) -> dict[str, Any] | None:
        raw = self.docs.get(rel_path.lstrip("/"))
        return from_firestore_doc({"name": self.doc_name(rel_path), "fields": raw}) if raw else None

    def set_doc(self, rel_path: str, data: dict[str, Any], id_token: str) -> None:
        self.docs[rel_path.lstrip("/")] = to_firestore_fields(data)

    def delete_doc(self, rel_path: str, id_token: str) -> None:
        self.docs.pop(rel_path.lstrip("/"), None)

    def list_collection(self, rel_path: str, id_token: str) -> list[dict[str, Any]]:
        prefix = rel_path.strip("/") + "/"
        out: list[dict[str, Any]] = []
        for path, fields in self.docs.items():
            if path.startswith(prefix) and "/" not in path[len(prefix) :]:
                out.append(from_firestore_doc({"name": self.doc_name(path), "fields": fields}))
        return out

    def commit_writes(self, writes: list[dict[str, Any]], id_token: str) -> None:
        for w in writes:
            if "delete" in w:
                self.docs.pop(self._strip_root(w["delete"]), None)
            elif "update" in w:
                path = self._strip_root(w["update"]["name"])
                new_fields = dict(w["update"]["fields"])
                mask = (w.get("updateMask") or {}).get("fieldPaths")
                if mask and path in self.docs:
                    merged = dict(self.docs[path])
                    for k in mask:
                        if k in new_fields:
                            merged[k] = new_fields[k]
                    self.docs[path] = merged
                else:
                    self.docs[path] = new_fields


def test_firestore_value_roundtrip():
    sample = {
        "flag": True,
        "count": 42,
        "score": 0.95,
        "title": "StudyBuddy",
        "empty": None,
        "tags": ["rag", "3d"],
        "nested": {"page": 2},
    }
    encoded = to_firestore_fields(sample)
    assert encoded["flag"] == {"booleanValue": True}
    assert encoded["count"] == {"integerValue": "42"}
    assert from_firestore_value(to_firestore_value(sample)) == sample


def test_firestore_store_user_isolation(tmp_path: Path):
    fs_mock = InMemoryFirestoreClient()
    store = FirestoreStudyStore(
        project_id="studybuddy-akash-2026",
        data_dir=tmp_path / "data",
        firestore_client=fs_mock,
    )
    embedder = DeterministicKeywordEmbedder()

    c_a = [TextChunk(0, 1, "Quantum entanglement correlates distant spin states.", 7)]
    c_b = [TextChunk(0, 1, "Macroeconomics studies fiscal policy and inflation.", 6)]
    store.add_document(
        "doc-a",
        "physics.md",
        "md",
        tmp_path / "physics.md",
        c_a,
        embedder.embed_texts([c_a[0].text]),
        user_id="user-a",
        id_token="tok-a",
    )
    store.add_document(
        "doc-b",
        "econ.md",
        "md",
        tmp_path / "econ.md",
        c_b,
        embedder.embed_texts([c_b[0].text]),
        user_id="user-b",
        id_token="tok-b",
    )

    assert [d["filename"] for d in store.list_documents(user_id="user-a")] == ["physics.md"]
    assert [d["filename"] for d in store.list_documents(user_id="user-b")] == ["econ.md"]

    q_emb = embedder.embed_texts(["fiscal policy inflation"])[0]
    hits_a = store.query_similar(q_emb, top_k=5, user_id="user-a")
    assert len(hits_a) == 1
    assert hits_a[0]["source_file"] == "physics.md"


def test_auth_required_and_multi_user_api(tmp_path: Path):
    store = StudyStore(data_dir=tmp_path / "data")

    def fake_verifier(auth_header: str | None) -> AuthUser:
        from fastapi import HTTPException

        if auth_header == "Bearer token-alice":
            return AuthUser(uid="alice", email="alice@example.com", name="Alice", id_token="token-alice")
        if auth_header == "Bearer token-bob":
            return AuthUser(uid="bob", email="bob@example.com", name="Bob", id_token="token-bob")
        raise HTTPException(status_code=401, detail="Authentication required.")

    app = create_app(
        store=store,
        embedder=DeterministicKeywordEmbedder(),
        llm=FallbackLLMClient(),
        firebase_config={"projectId": "demo", "apiKey": "demo-key"},
        token_verifier=fake_verifier,
        auth_required=True,
    )
    client = TestClient(app)

    assert client.get("/api/auth/config").json()["enabled"] is True
    assert client.get("/api/documents").status_code == 401

    up_alice = client.post(
        "/api/upload",
        headers={"Authorization": "Bearer token-alice"},
        files={"file": ("alice.txt", b"Neural networks learn layered feature representations.", "text/plain")},
    )
    assert up_alice.status_code == 200

    alice_docs = client.get("/api/documents", headers={"Authorization": "Bearer token-alice"}).json()["documents"]
    bob_docs = client.get("/api/documents", headers={"Authorization": "Bearer token-bob"}).json()["documents"]
    assert len(alice_docs) == 1
    assert len(bob_docs) == 0
