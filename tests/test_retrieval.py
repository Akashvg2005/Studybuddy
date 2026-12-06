"""Unit tests for vector retrieval, grounded Q&A, and note persistence."""

import hashlib
import math
from pathlib import Path

from app.ingest import TextChunk
from app.llm import FallbackLLMClient
from app.rag import ask_question, retrieve_chunks
from app.store import StudyStore


class DeterministicKeywordEmbedder:
    """Fast local test embedder hashing tokens into a fixed 256-dim unit vector."""

    dim = 256

    def embed_texts(self, texts: list[str]) -> list[list[float]]:
        vectors: list[list[float]] = []
        for text in texts:
            vec = [0.0] * self.dim
            for token in text.lower().split():
                clean = token.strip(".,!?;:\"'()")
                if not clean:
                    continue
                digest = hashlib.sha256(clean.encode("utf-8")).digest()
                idx = int.from_bytes(digest[:2], "big") % self.dim
                sign = 1.0 if digest[2] % 2 == 0 else -1.0
                vec[idx] += sign
            norm = math.sqrt(sum(v * v for v in vec)) or 1.0
            vectors.append([v / norm for v in vec])
        return vectors


def test_retrieve_and_ask_saves_note_and_links_chunk(tmp_path: Path):
    store = StudyStore(data_dir=tmp_path / "data")
    embedder = DeterministicKeywordEmbedder()
    llm = FallbackLLMClient()

    chunks = [
        TextChunk(
            chunk_index=0,
            page=1,
            text="Photosynthesis converts sunlight into chemical energy inside chloroplasts.",
            token_count=9,
        ),
        TextChunk(
            chunk_index=1,
            page=2,
            text="Backpropagation computes gradients through neural network layers using chain rule.",
            token_count=11,
        ),
        TextChunk(
            chunk_index=2,
            page=3,
            text="Mitosis divides somatic cells into two genetically identical daughter cells.",
            token_count=10,
        ),
    ]
    embeddings = embedder.embed_texts([c.text for c in chunks])
    store.add_document(
        doc_id="doc-1",
        filename="biology_and_ml.md",
        file_type="md",
        file_path=tmp_path / "biology_and_ml.md",
        chunks=chunks,
        embeddings=embeddings,
    )

    hits = retrieve_chunks(
        "How does backpropagation compute gradients in neural layers?",
        store=store,
        embedder=embedder,
        top_k=2,
    )
    assert len(hits) == 2
    assert hits[0]["chunk_id"] == "doc-1:1"
    assert hits[0]["source_file"] == "biology_and_ml.md"
    assert hits[0]["page"] == 2

    response = ask_question(
        "What does photosynthesis convert sunlight into?",
        store=store,
        embedder=embedder,
        llm=llm,
        top_k=2,
    )
    assert response["used_llm"] is False
    assert "No LLM API key is set" in response["answer"]
    assert response["citations"][0]["chunk_id"] == "doc-1:0"

    notes = store.list_notes()
    assert len(notes) == 1
    assert notes[0]["question"] == "What does photosynthesis convert sunlight into?"

    detail = store.get_chunk_detail("doc-1:0")
    assert detail is not None
    assert len(detail["questions"]) == 1
    assert detail["questions"][0]["question"] == "What does photosynthesis convert sunlight into?"
