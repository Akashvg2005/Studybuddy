"""Quiz generation and answer scoring over topic clusters."""

from __future__ import annotations

import re
import uuid
from typing import Any

from app.llm import LLMClient


def _normalize(value: str) -> str:
    return " ".join(value.strip().lower().split())


def is_answer_correct(question: dict[str, Any], raw_user_answer: str) -> bool:
    """Check whether ``raw_user_answer`` matches the expected ``correct_answer``."""
    user_norm = _normalize(raw_user_answer or "")
    if not user_norm:
        return False

    correct_raw = str(question.get("correct_answer", ""))
    correct_norm = _normalize(correct_raw)
    if not correct_norm:
        return False

    if user_norm == correct_norm:
        return True

    options = [str(o) for o in question.get("options") or []]
    if options and len(user_norm) == 1 and "a" <= user_norm <= "z":
        idx = ord(user_norm) - ord("a")
        if 0 <= idx < len(options) and _normalize(options[idx]) == correct_norm:
            return True

    if question.get("type") == "short":
        pattern = rf"\b{re.escape(correct_norm)}\b"
        if re.search(pattern, user_norm):
            return True

    return False


def evaluate_answers(
    questions: list[dict[str, Any]],
    user_answers: dict[str, str],
) -> dict[str, Any]:
    """Score ``user_answers`` against ``questions`` and return detailed feedback."""
    results: list[dict[str, Any]] = []
    correct_count = 0

    for q in questions:
        qid = str(q.get("id", ""))
        user_ans = str(user_answers.get(qid, "") or "")
        correct_ans = str(q.get("correct_answer", ""))
        passed = is_answer_correct(q, user_ans)
        if passed:
            correct_count += 1
        results.append(
            {
                "id": qid,
                "question": q.get("question", ""),
                "user_answer": user_ans,
                "correct_answer": correct_ans,
                "is_correct": passed,
                "explanation": q.get("explanation", ""),
                "source_chunk_id": q.get("source_chunk_id", ""),
            }
        )

    total = len(questions)
    percentage = round((correct_count / total) * 100.0, 1) if total > 0 else 0.0
    return {
        "score": correct_count,
        "total": total,
        "percentage": percentage,
        "results": results,
    }


def create_quiz(
    cluster_id: int,
    store: Any,
    llm: LLMClient,
    num_questions: int = 5,
    user_id: str = "local",
    id_token: str = "",
) -> dict[str, Any]:
    """Generate and persist a quiz for ``cluster_id``."""
    cluster = store.get_cluster(cluster_id, user_id=user_id, id_token=id_token)
    if not cluster:
        raise KeyError(f"Cluster {cluster_id} not found.")

    passages = store.get_cluster_passages(cluster_id, user_id=user_id, id_token=id_token)
    if not passages:
        raise ValueError(f"Cluster {cluster_id} has no passages to quiz.")

    questions = llm.generate_quiz(
        cluster_label=cluster["label"],
        passages=passages,
        num_questions=num_questions,
    )
    quiz_id = str(uuid.uuid4())
    store.save_generated_quiz(
        quiz_id=quiz_id,
        cluster_id=cluster_id,
        cluster_label=cluster["label"],
        questions=questions,
        user_id=user_id,
        id_token=id_token,
    )

    public_questions = [
        {
            "id": q["id"],
            "type": q["type"],
            "question": q["question"],
            "options": q.get("options", []),
            "source_chunk_id": q.get("source_chunk_id", ""),
        }
        for q in questions
    ]

    return {
        "quiz_id": quiz_id,
        "cluster_id": cluster_id,
        "cluster_label": cluster["label"],
        "cluster_color": cluster["color"],
        "used_llm": llm.is_configured,
        "questions": public_questions,
    }


def check_quiz_question(
    quiz_id: str,
    question_id: str,
    user_answer: str,
    store: Any,
    user_id: str = "local",
    id_token: str = "",
) -> dict[str, Any]:
    """Check a single question in a generated quiz without finalizing the attempt."""
    quiz = store.get_generated_quiz(quiz_id, user_id=user_id, id_token=id_token)
    if not quiz:
        raise KeyError(f"Quiz '{quiz_id}' not found.")

    target = next((q for q in quiz["questions"] if str(q.get("id")) == str(question_id)), None)
    if not target:
        raise KeyError(f"Question '{question_id}' not found in quiz.")

    passed = is_answer_correct(target, user_answer)
    source_chunk_id = str(target.get("source_chunk_id", ""))
    source_ref = ""
    if source_chunk_id:
        detail = store.get_chunk_detail(source_chunk_id, user_id=user_id, id_token=id_token)
        if detail:
            source_ref = f"{detail.get('source_file', '')} (p.{detail.get('page', 1)})"

    return {
        "id": str(target.get("id", "")),
        "is_correct": passed,
        "correct_answer": str(target.get("correct_answer", "")),
        "explanation": str(target.get("explanation", "")),
        "source_chunk_id": source_chunk_id,
        "source_ref": source_ref,
    }


def submit_quiz(
    quiz_id: str,
    user_answers: dict[str, str],
    store: Any,
    user_id: str = "local",
    id_token: str = "",
) -> dict[str, Any]:
    """Grade a previously generated quiz and record the attempt."""
    quiz = store.get_generated_quiz(quiz_id, user_id=user_id, id_token=id_token)
    if not quiz:
        raise KeyError(f"Quiz '{quiz_id}' not found.")

    scored = evaluate_answers(quiz["questions"], user_answers)
    attempt = store.save_quiz_attempt(
        cluster_id=quiz["cluster_id"],
        cluster_label=quiz["cluster_label"],
        score=scored["score"],
        total=scored["total"],
        percentage=scored["percentage"],
        results=scored["results"],
        user_id=user_id,
        id_token=id_token,
    )
    return attempt
