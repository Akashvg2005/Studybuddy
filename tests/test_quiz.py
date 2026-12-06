"""Unit tests for quiz generation, scoring, and least-reviewed cluster ordering."""

from pathlib import Path

from app.cluster import cluster_and_project
from app.ingest import TextChunk
from app.llm import FallbackLLMClient
from app.quiz import create_quiz, evaluate_answers, submit_quiz
from app.store import StudyStore
from tests.test_retrieval import DeterministicKeywordEmbedder


def test_evaluate_answers_scoring_rules():
    questions = [
        {
            "id": "q1",
            "type": "mcq",
            "question": "Pick the organelle for ATP synthesis",
            "options": ["Ribosome", "Mitochondria", "Golgi", "Lysosome"],
            "correct_answer": "Mitochondria",
            "explanation": "Mitochondria generate ATP.",
            "source_chunk_id": "d1:0",
        },
        {
            "id": "q2",
            "type": "mcq",
            "question": "Pick gradient algorithm",
            "options": ["Backpropagation", "Quicksort", "BFS", "Hashing"],
            "correct_answer": "Backpropagation",
            "explanation": "Backpropagation computes gradients.",
            "source_chunk_id": "d1:1",
        },
        {
            "id": "q3",
            "type": "short",
            "question": "Name the energy currency of cells",
            "options": [],
            "correct_answer": "ATP",
            "explanation": "Adenosine triphosphate (ATP).",
            "source_chunk_id": "d1:0",
        },
    ]

    scored = evaluate_answers(
        questions,
        {
            "q1": "mitochondria",  # case-insensitive match
            "q2": "a",             # letter index match for option 0
            "q3": "The molecule is ATP in cells",  # short-answer whole word match
        },
    )
    assert scored["score"] == 3
    assert scored["total"] == 3
    assert scored["percentage"] == 100.0

    partial = evaluate_answers(
        questions,
        {"q1": "Ribosome", "q2": "Backpropagation", "q3": ""},
    )
    assert partial["score"] == 1
    assert partial["total"] == 3
    assert partial["percentage"] == 33.3
    assert partial["results"][0]["is_correct"] is False
    assert partial["results"][1]["is_correct"] is True
    assert partial["results"][2]["is_correct"] is False


def test_quiz_creation_submission_and_least_reviewed_ordering(tmp_path: Path):
    store = StudyStore(data_dir=tmp_path / "data")
    embedder = DeterministicKeywordEmbedder()
    llm = FallbackLLMClient()

    chunks = [
        TextChunk(0, 1, "Backpropagation updates neural network weights via stochastic gradient descent.", 9),
        TextChunk(1, 1, "Attention mechanisms compute weighted keys queries and values in transformers.", 10),
        TextChunk(2, 2, "Photosynthesis captures photons inside chlorophyll molecules within plant chloroplasts.", 9),
        TextChunk(3, 2, "Cellular respiration oxidizes glucose molecules to produce adenosine triphosphate.", 9),
    ]
    embeddings = embedder.embed_texts([c.text for c in chunks])
    store.add_document("d1", "study.md", "md", tmp_path / "study.md", chunks, embeddings)

    c_ids, texts, embs, metas = store.get_all_chunks_for_clustering()
    clustering = cluster_and_project(c_ids, texts, embs, n_clusters=2)
    store.save_clustering_result(c_ids, metas, clustering)

    clusters_before = store.list_clusters_for_quiz()
    assert len(clusters_before) == 2
    first_cluster_id = clusters_before[0]["id"]

    quiz = create_quiz(first_cluster_id, store=store, llm=llm, num_questions=5)
    assert len(quiz["questions"]) == 5

    # Read full quiz from store to submit a mix of answers
    stored_quiz = store.get_generated_quiz(quiz["quiz_id"])
    assert stored_quiz is not None
    answers = {
        q["id"]: q["correct_answer"] if i < 3 else "wrong-answer"
        for i, q in enumerate(stored_quiz["questions"])
    }
    attempt = submit_quiz(quiz["quiz_id"], answers, store=store)
    assert attempt["score"] == 3
    assert attempt["total"] == 5
    assert attempt["percentage"] == 60.0

    # After reviewing first_cluster_id once, the unreviewed cluster must now come first.
    clusters_after = store.list_clusters_for_quiz()
    assert clusters_after[0]["id"] != first_cluster_id
    assert clusters_after[-1]["id"] == first_cluster_id
    assert clusters_after[-1]["review_count"] == 1
