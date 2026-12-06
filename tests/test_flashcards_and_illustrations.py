"""Unit and API tests for spaced-repetition flashcards and document illustrations."""

from datetime import datetime, timedelta, timezone
from pathlib import Path

from fastapi.testclient import TestClient

from app.flashcards import compute_sm2, select_study_session
from app.llm import FallbackLLMClient
from app.main import create_app
from app.store import StudyStore
from tests.test_retrieval import DeterministicKeywordEmbedder


def test_sm2_schedule_and_session_ordering():
    now = datetime(2026, 12, 6, 12, 0, tzinfo=timezone.utc)
    new_card = {"id": "c1", "ease_factor": 2.5, "interval_days": 0.0, "repetitions": 0, "lapses": 0}

    # First time Good -> 1 day
    good1 = compute_sm2(new_card, rating=3, now=now)
    assert good1["repetitions"] == 1
    assert good1["interval_days"] == 1.0

    # Second time Good -> 3 days
    good2 = compute_sm2({**new_card, **good1}, rating=3, now=now)
    assert good2["repetitions"] == 2
    assert good2["interval_days"] == 3.0

    # Miss (Again) -> resets reps, reduces ease, 10 min delay
    again = compute_sm2({**new_card, **good2}, rating=1, now=now)
    assert again["repetitions"] == 0
    assert again["lapses"] == 1
    assert again["ease_factor"] == 2.3
    assert again["next_review_at"] == (now + timedelta(minutes=10)).isoformat()

    # Session selection prioritizes weakest due cards first, then mixes new cards
    due_weak = {
        "id": "weak",
        "cluster_id": 0,
        "ease_factor": 1.6,
        "interval_days": 1.0,
        "repetitions": 1,
        "lapses": 2,
        "last_reviewed_at": (now - timedelta(days=2)).isoformat(),
        "next_review_at": (now - timedelta(hours=3)).isoformat(),
    }
    due_strong = {
        "id": "strong",
        "cluster_id": 0,
        "ease_factor": 2.7,
        "interval_days": 3.0,
        "repetitions": 2,
        "lapses": 0,
        "last_reviewed_at": (now - timedelta(days=4)).isoformat(),
        "next_review_at": (now - timedelta(hours=1)).isoformat(),
    }
    future_card = {
        "id": "future",
        "cluster_id": 0,
        "ease_factor": 2.5,
        "interval_days": 5.0,
        "repetitions": 2,
        "lapses": 0,
        "last_reviewed_at": now.isoformat(),
        "next_review_at": (now + timedelta(days=5)).isoformat(),
    }
    fresh_card = {
        "id": "new1",
        "cluster_id": 0,
        "ease_factor": 2.5,
        "interval_days": 0.0,
        "repetitions": 0,
        "lapses": 0,
        "created_at": now.isoformat(),
    }

    session = select_study_session(
        [due_strong, future_card, due_weak, fresh_card],
        cluster_id=0,
        max_cards=10,
        new_limit=2,
        now=now,
    )
    ids = [c["id"] for c in session["cards"]]
    assert ids == ["weak", "strong", "new1"]
    assert session["stats"]["due_count"] == 2
    assert session["stats"]["new_count"] == 1


def test_flashcards_and_illustrations_api_flow(tmp_path: Path):
    store = StudyStore(data_dir=tmp_path / "data")
    app = create_app(
        store=store,
        embedder=DeterministicKeywordEmbedder(),
        llm=FallbackLLMClient(),
    )
    client = TestClient(app)

    md_text = (
        b"# Cellular Respiration\n"
        b"Glycolysis splits glucose into pyruvate inside the cytoplasm and produces ATP. "
        b"Unlike anaerobic fermentation, aerobic respiration uses oxygen in mitochondria to generate far more ATP.\n\n"
        b"# Photosynthesis\n"
        b"Chloroplasts capture light energy during light-dependent reactions to power the Calvin cycle."
    )
    up = client.post(
        "/api/upload",
        files={"file": ("biology.md", md_text, "text/markdown")},
    )
    assert up.status_code == 200
    doc_id = up.json()["document"]["id"]

    # 1. Document illustrations: outline with highlights + diagrams
    ill = client.get(f"/api/documents/{doc_id}/illustrations")
    assert ill.status_code == 200
    ill_data = ill.json()
    assert len(ill_data["outline"]) >= 1
    assert len(ill_data["outline"][0]["highlights"]) >= 1
    assert any(d["type"] == "comparison" for d in ill_data["diagrams"])

    # 2. Draft flashcards -> edit -> batch save
    draft_res = client.post("/api/flashcards/draft", json={"doc_id": doc_id, "max_cards": 4})
    assert draft_res.status_code == 200
    drafts = draft_res.json()["drafts"]
    assert len(drafts) >= 1
    drafts[0]["question"] = "Edited question: What does glycolysis produce?"

    save_res = client.post("/api/flashcards/batch", json={"cards": drafts})
    assert save_res.status_code == 200
    saved_cards = save_res.json()["cards"]
    assert saved_cards[0]["question"] == "Edited question: What does glycolysis produce?"

    # 3. Topics due counts and study session
    list_res = client.get("/api/flashcards")
    assert list_res.status_code == 200
    assert list_res.json()["total_new"] == len(saved_cards)
    assert len(list_res.json()["topics"]) >= 1

    sess_res = client.get("/api/flashcards/session")
    assert sess_res.status_code == 200
    assert len(sess_res.json()["cards"]) >= 1
    card_id = sess_res.json()["cards"][0]["id"]

    # 4. Miss card (rating=1) -> should_explain=True + dashboard feedback
    rev = client.post(f"/api/flashcards/{card_id}/review", json={"rating": 1})
    assert rev.status_code == 200
    assert rev.json()["should_explain"] is True
    assert "explain_prompt" in rev.json()

    dash = client.get("/api/dashboard").json()
    assert dash["summary"]["flashcard_reviews"] == 1
    assert len(dash["flashcard_reviews"]) == 1

    # 5. Update & delete card
    upd = client.put(
        f"/api/flashcards/{card_id}",
        json={"question": "Updated Q?", "answer": "Updated A."},
    )
    assert upd.status_code == 200
    assert upd.json()["card"]["question"] == "Updated Q?"

    dele = client.delete(f"/api/flashcards/{card_id}")
    assert dele.status_code == 200


def test_illustrations_fallback_never_returns_500_on_cache_or_model_error(tmp_path: Path):
    from app.llm import GeminiLLMClient

    class BrokenGeminiStub(GeminiLLMClient):
        def __init__(self):
            self.model = "nonexistent-model"

            class _FakeModels:
                def generate_content(self, **kwargs):
                    raise RuntimeError("404 Model not found")

            class _FakeClient:
                models = _FakeModels()

            self._client = _FakeClient()

    store = StudyStore(data_dir=tmp_path / "data")
    app = create_app(
        store=store,
        embedder=DeterministicKeywordEmbedder(),
        llm=BrokenGeminiStub(),
    )
    client = TestClient(app)

    up = client.post(
        "/api/upload",
        files={"file": ("respiration.md", b"# Glycolysis\nGlucose splits into pyruvate generating ATP.", "text/markdown")},
    )
    assert up.status_code == 200
    doc_id = up.json()["document"]["id"]

    ill = client.get(f"/api/documents/{doc_id}/illustrations")
    assert ill.status_code == 200
    assert len(ill.json()["outline"]) >= 1

    drafts = client.post("/api/flashcards/draft", json={"doc_id": doc_id, "max_cards": 2})
    assert drafts.status_code == 200
    assert len(drafts.json()["drafts"]) >= 1
