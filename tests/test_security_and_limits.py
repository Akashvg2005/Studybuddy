"""Unit tests for /ask rate limiting, hosted embedder selection, upload limits, and rules."""

from pathlib import Path

from fastapi import HTTPException
from fastapi.testclient import TestClient

from app.auth import AuthUser
from app.ingest import GeminiEmbedder, SentenceTransformerEmbedder, get_embedder
from app.llm import FallbackLLMClient
from app.main import create_app
from app.rate_limit import SlidingWindowRateLimiter
from app.store import StudyStore
from tests.test_retrieval import DeterministicKeywordEmbedder


def test_sliding_window_rate_limiter_resets_after_window():
    now = [100.0]
    limiter = SlidingWindowRateLimiter(max_requests=2, window_seconds=60, clock=lambda: now[0])

    assert limiter.check("alice") == (True, 0)
    now[0] = 110.0
    assert limiter.check("alice") == (True, 0)

    allowed, retry = limiter.check("alice")
    assert allowed is False
    assert retry == 50

    # Independent user still allowed
    assert limiter.check("bob") == (True, 0)

    # Window advances past the first hit
    now[0] = 161.0
    assert limiter.check("alice") == (True, 0)


def test_api_ask_rate_limit_per_user(tmp_path: Path):
    store = StudyStore(data_dir=tmp_path / "data")

    def fake_verifier(auth_header: str | None) -> AuthUser:
        if auth_header == "Bearer alice":
            return AuthUser(uid="alice", email="alice@example.com")
        if auth_header == "Bearer bob":
            return AuthUser(uid="bob", email="bob@example.com")
        raise HTTPException(status_code=401, detail="Unauthorized")

    app = create_app(
        store=store,
        embedder=DeterministicKeywordEmbedder(),
        llm=FallbackLLMClient(),
        firebase_config={"projectId": "demo", "apiKey": "demo"},
        token_verifier=fake_verifier,
        auth_required=True,
        ask_rate_limiter=SlidingWindowRateLimiter(max_requests=2, window_seconds=60),
    )
    client = TestClient(app)

    assert client.post("/api/ask", headers={"Authorization": "Bearer alice"}, json={"question": "q1"}).status_code == 200
    assert client.post("/api/ask", headers={"Authorization": "Bearer alice"}, json={"question": "q2"}).status_code == 200

    blocked = client.post("/api/ask", headers={"Authorization": "Bearer alice"}, json={"question": "q3"})
    assert blocked.status_code == 429
    assert "Retry-After" in blocked.headers

    # Different user has an independent quota
    assert client.post("/api/ask", headers={"Authorization": "Bearer bob"}, json={"question": "q1"}).status_code == 200


def test_embedder_selection_for_memory_constrained_hosts(monkeypatch):
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)
    monkeypatch.delenv("GOOGLE_API_KEY", raising=False)
    monkeypatch.setenv("EMBEDDING_PROVIDER", "auto")
    assert isinstance(get_embedder(), SentenceTransformerEmbedder)

    monkeypatch.setenv("GEMINI_API_KEY", "test-gemini-key")
    assert isinstance(get_embedder(), GeminiEmbedder)

    monkeypatch.setenv("EMBEDDING_PROVIDER", "local")
    assert isinstance(get_embedder(), SentenceTransformerEmbedder)


def test_upload_size_limit_returns_413(tmp_path: Path, monkeypatch):
    monkeypatch.setenv("MAX_UPLOAD_MB", "0")
    store = StudyStore(data_dir=tmp_path / "data")
    app = create_app(
        store=store,
        embedder=DeterministicKeywordEmbedder(),
        llm=FallbackLLMClient(),
    )
    client = TestClient(app)
    res = client.post("/api/upload", files={"file": ("big.txt", b"hello world", "text/plain")})
    assert res.status_code == 413


def test_security_rules_enforce_user_id():
    fs_rules = Path("firestore.rules").read_text(encoding="utf-8")
    st_rules = Path("storage.rules").read_text(encoding="utf-8")
    assert "request.auth.uid == userId" in fs_rules
    assert "user_id == request.auth.uid" in fs_rules
    assert "allow read, write: if false" in fs_rules
    assert "request.auth.uid == userId" in st_rules
    assert "user_id" in st_rules


def test_numpy_serverless_clustering_fallback():
    import numpy as np

    from app.cluster import _numpy_kmeans, _numpy_pca_3d, _pure_tfidf_keywords

    rng = np.random.default_rng(1)
    embs = np.vstack([rng.normal(1.0, 0.1, (4, 16)), rng.normal(-1.0, 0.1, (4, 16))])
    labels = _numpy_kmeans(embs, k=2)
    assert len(labels) == 8
    assert len(set(labels)) == 2

    coords = _numpy_pca_3d(embs)
    assert coords.shape == (8, 3)

    kws = _pure_tfidf_keywords(
        {0: ["neural network gradient"], 1: ["chloroplast photosynthesis"]},
        n_clusters=2,
        top_k=3,
    )
    assert len(kws[0]) >= 2
    assert len(kws[1]) >= 2


def test_upload_and_quiz_rate_limits_and_vercel_entrypoint(tmp_path: Path):
    store = StudyStore(data_dir=tmp_path / "data")
    app = create_app(
        store=store,
        embedder=DeterministicKeywordEmbedder(),
        llm=FallbackLLMClient(),
        upload_rate_limiter=SlidingWindowRateLimiter(max_requests=1, window_seconds=60),
        quiz_rate_limiter=SlidingWindowRateLimiter(max_requests=1, window_seconds=60),
    )
    client = TestClient(app)

    r1 = client.post("/api/upload", files={"file": ("n1.txt", b"Gradient descent optimizes loss functions.", "text/plain")})
    assert r1.status_code == 200
    r2 = client.post("/api/upload", files={"file": ("n2.txt", b"Another study file.", "text/plain")})
    assert r2.status_code == 429

    q1 = client.post("/api/quiz/generate", json={"cluster_id": 0, "num_questions": 2})
    assert q1.status_code == 200
    q2 = client.post("/api/quiz/generate", json={"cluster_id": 0, "num_questions": 2})
    assert q2.status_code == 429

    from api.index import app as vercel_app

    assert vercel_app is not None


def test_max_documents_per_user_limit(tmp_path: Path):
    store = StudyStore(data_dir=tmp_path / "data")
    app = create_app(
        store=store,
        embedder=DeterministicKeywordEmbedder(),
        llm=FallbackLLMClient(),
        max_documents_per_user=2,
    )
    client = TestClient(app)

    health = client.get("/api/health").json()
    assert health["limits"]["max_documents"] == 2

    assert (
        client.post(
            "/api/upload",
            files={"file": ("one.txt", b"First study document on neural networks.", "text/plain")},
        ).status_code
        == 200
    )
    assert (
        client.post(
            "/api/upload",
            files={"file": ("two.txt", b"Second study document on organic chemistry.", "text/plain")},
        ).status_code
        == 200
    )

    blocked = client.post(
        "/api/upload",
        files={"file": ("three.txt", b"Third document exceeds max_documents limit.", "text/plain")},
    )
    assert blocked.status_code == 400
    assert "maximum 2 files allowed" in blocked.json()["detail"].lower()

