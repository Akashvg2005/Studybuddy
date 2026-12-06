"""Document parsing, token-aware chunking, and local embeddings."""

from __future__ import annotations

import math
import os
import re
import threading
from dataclasses import dataclass
from pathlib import Path
from typing import Protocol

from pypdf import PdfReader

SUPPORTED_EXTENSIONS = {".pdf", ".md", ".txt"}
DEFAULT_CHUNK_TOKENS = 500
DEFAULT_OVERLAP_TOKENS = 50
DEFAULT_MODEL_NAME = "all-MiniLM-L6-v2"
DEFAULT_GEMINI_EMBED_MODEL = "models/gemini-embedding-001"
DEFAULT_EMBED_DIM = 384

# Word-or-punctuation token pattern that tracks subword token counts closely
# without requiring an external tokenizer download at import time.
_TOKEN_RE = re.compile(r"\w+|[^\w\s]", re.UNICODE)


@dataclass
class TextChunk:
    """A single chunk extracted from an uploaded document."""

    chunk_index: int
    page: int
    text: str
    token_count: int


class Embedder(Protocol):
    """Minimal embedding interface used by ingest and RAG."""

    provider_name: str

    def embed_texts(self, texts: list[str]) -> list[list[float]]:
        """Return dense vector embeddings for each input text."""


class SentenceTransformerEmbedder:
    """Lazy-loaded local embedder backed by ``all-MiniLM-L6-v2``."""

    provider_name = "local"

    def __init__(self, model_name: str = DEFAULT_MODEL_NAME) -> None:
        self.model_name = model_name
        self._model = None
        self._lock = threading.Lock()

    def _get_model(self):
        if self._model is None:
            with self._lock:
                if self._model is None:
                    try:
                        from sentence_transformers import SentenceTransformer
                    except ImportError as exc:
                        raise RuntimeError(
                            "Local sentence-transformers is not installed. Set GEMINI_API_KEY in your server environment to use hosted Gemini embeddings."
                        ) from exc

                    self._model = SentenceTransformer(self.model_name)
        return self._model

    def embed_texts(self, texts: list[str]) -> list[list[float]]:
        if not texts:
            return []
        model = self._get_model()
        vectors = model.encode(
            texts,
            normalize_embeddings=True,
            show_progress_bar=False,
        )
        return [vec.tolist() for vec in vectors]


class GeminiEmbedder:
    """Hosted Gemini embedding API client to avoid local PyTorch/model RAM overhead."""

    provider_name = "gemini"

    def __init__(
        self,
        api_key: str,
        model_name: str | None = None,
        output_dim: int = DEFAULT_EMBED_DIM,
        batch_size: int = 50,
    ) -> None:
        if not api_key:
            raise ValueError("GEMINI_API_KEY must be non-empty for GeminiEmbedder.")
        from google import genai

        self._client = genai.Client(api_key=api_key)
        self.model_name = model_name or os.environ.get(
            "GEMINI_EMBED_MODEL", DEFAULT_GEMINI_EMBED_MODEL
        )
        self.output_dim = output_dim
        self.batch_size = batch_size

    def embed_texts(self, texts: list[str]) -> list[list[float]]:
        if not texts:
            return []
        from google.genai import types

        all_vectors: list[list[float]] = []
        for start in range(0, len(texts), self.batch_size):
            batch = texts[start : start + self.batch_size]
            res = self._client.models.embed_content(
                model=self.model_name,
                contents=batch,
                config=types.EmbedContentConfig(output_dimensionality=self.output_dim),
            )
            for item in res.embeddings:
                vals = list(map(float, item.values))
                norm = math.sqrt(sum(v * v for v in vals)) or 1.0
                all_vectors.append([v / norm for v in vals])
        return all_vectors


_default_local_embedder = SentenceTransformerEmbedder()


def get_embedder() -> Embedder:
    """Select hosted Gemini embeddings or local SentenceTransformer embeddings.

    Set ``EMBEDDING_PROVIDER=gemini`` (or ``auto`` with ``GEMINI_API_KEY``) to
    use the hosted embedding API and keep host RAM usage low.
    """
    mode = os.environ.get("EMBEDDING_PROVIDER", "auto").strip().lower()
    gemini_key = (
        os.environ.get("GEMINI_API_KEY", "").strip()
        or os.environ.get("GOOGLE_API_KEY", "").strip()
    )

    if mode == "gemini":
        return GeminiEmbedder(api_key=gemini_key)
    if mode == "auto" and gemini_key:
        return GeminiEmbedder(api_key=gemini_key)
    return _default_local_embedder


def count_tokens(text: str) -> int:
    """Count approximate tokens in ``text``."""
    return len(_TOKEN_RE.findall(text))


def chunk_text(
    text: str,
    chunk_size: int = DEFAULT_CHUNK_TOKENS,
    overlap: int = DEFAULT_OVERLAP_TOKENS,
    page: int = 1,
    start_index: int = 0,
) -> list[TextChunk]:
    """Split ``text`` into overlapping token windows preserving original spacing.

    Uses character offsets of matched tokens so punctuation, code blocks, and
    line breaks remain intact within each chunk.
    """
    if chunk_size <= 0:
        raise ValueError("chunk_size must be positive.")
    if overlap < 0 or overlap >= chunk_size:
        raise ValueError("overlap must satisfy 0 <= overlap < chunk_size.")

    cleaned = text.strip()
    if not cleaned:
        return []

    spans = [(m.start(), m.end()) for m in _TOKEN_RE.finditer(cleaned)]
    if not spans:
        return []

    chunks: list[TextChunk] = []
    step = chunk_size - overlap
    total = len(spans)
    pos = 0
    idx = start_index

    while pos < total:
        end = min(pos + chunk_size, total)
        char_start = spans[pos][0]
        char_end = spans[end - 1][1]
        snippet = cleaned[char_start:char_end].strip()
        if snippet:
            chunks.append(
                TextChunk(
                    chunk_index=idx,
                    page=page,
                    text=snippet,
                    token_count=end - pos,
                )
            )
            idx += 1
        if end >= total:
            break
        pos += step

    return chunks


def extract_pages(file_path: Path) -> list[tuple[int, str]]:
    """Extract ``(page_number, text)`` pairs from a PDF, Markdown, or text file."""
    suffix = file_path.suffix.lower()
    if suffix not in SUPPORTED_EXTENSIONS:
        raise ValueError(
            f"Unsupported file type '{suffix}'. Allowed: {', '.join(sorted(SUPPORTED_EXTENSIONS))}"
        )

    if suffix == ".pdf":
        reader = PdfReader(str(file_path))
        pages: list[tuple[int, str]] = []
        for page_num, page in enumerate(reader.pages, start=1):
            extracted = (page.extract_text() or "").strip()
            if extracted:
                pages.append((page_num, extracted))
        return pages

    content = file_path.read_text(encoding="utf-8", errors="replace").strip()
    return [(1, content)] if content else []


def parse_and_chunk_file(
    file_path: Path,
    chunk_size: int = DEFAULT_CHUNK_TOKENS,
    overlap: int = DEFAULT_OVERLAP_TOKENS,
) -> list[TextChunk]:
    """Parse a document into sequential chunks across its pages."""
    pages = extract_pages(file_path)
    all_chunks: list[TextChunk] = []
    next_idx = 0
    for page_num, page_text in pages:
        page_chunks = chunk_text(
            page_text,
            chunk_size=chunk_size,
            overlap=overlap,
            page=page_num,
            start_index=next_idx,
        )
        all_chunks.extend(page_chunks)
        next_idx += len(page_chunks)
    return all_chunks


def ingest_document(
    file_path: Path,
    embedder: Embedder | None = None,
    chunk_size: int = DEFAULT_CHUNK_TOKENS,
    overlap: int = DEFAULT_OVERLAP_TOKENS,
    max_chunks: int | None = None,
) -> tuple[list[TextChunk], list[list[float]]]:
    """Parse, chunk, and embed ``file_path``."""
    chunks = parse_and_chunk_file(
        file_path,
        chunk_size=chunk_size,
        overlap=overlap,
    )
    if not chunks:
        return [], []
    if max_chunks is not None and max_chunks > 0 and len(chunks) > max_chunks:
        raise ValueError(
            f"Document exceeds maximum allowed {max_chunks} chunks ({len(chunks)} generated)."
        )
    active_embedder = embedder or get_embedder()
    embeddings = active_embedder.embed_texts([c.text for c in chunks])
    return chunks, embeddings
