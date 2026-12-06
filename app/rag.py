"""Retrieval-augmented Q&A pipeline grounded in the user's uploaded notes."""

from __future__ import annotations

from typing import Any

from app.ingest import Embedder
from app.llm import LLMClient


def retrieve_chunks(
    query: str,
    store: Any,
    embedder: Embedder,
    top_k: int = 5,
    user_id: str = "local",
    id_token: str = "",
) -> list[dict[str, Any]]:
    """Embed ``query`` and retrieve the ``top_k`` closest chunks from Chroma."""
    cleaned = query.strip()
    if not cleaned:
        return []
    embeddings = embedder.embed_texts([cleaned])
    if not embeddings:
        return []
    return store.query_similar(
        embeddings[0],
        top_k=top_k,
        user_id=user_id,
        id_token=id_token,
    )


def ask_question(
    question: str,
    store: Any,
    embedder: Embedder,
    llm: LLMClient,
    top_k: int = 5,
    user_id: str = "local",
    id_token: str = "",
) -> dict[str, Any]:
    """Retrieve relevant chunks, generate/format an answer, and save the Q&A note."""
    cleaned = question.strip()
    if not cleaned:
        raise ValueError("Question must not be empty.")

    contexts = retrieve_chunks(
        cleaned,
        store=store,
        embedder=embedder,
        top_k=top_k,
        user_id=user_id,
        id_token=id_token,
    )
    answer = llm.answer_question(cleaned, contexts)
    saved = store.save_note(
        question=cleaned,
        answer=answer,
        citations=contexts,
        used_llm=llm.is_configured,
        user_id=user_id,
        id_token=id_token,
    )
    return {
        "note_id": saved["id"],
        "question": saved["question"],
        "answer": saved["answer"],
        "citations": saved["citations"],
        "used_llm": saved["used_llm"],
        "created_at": saved["created_at"],
    }
