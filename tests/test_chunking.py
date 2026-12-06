"""Unit tests for document parsing and token-window chunking."""

from pathlib import Path

import pytest

from app.ingest import chunk_text, count_tokens, parse_and_chunk_file


def test_chunk_text_respects_size_and_overlap():
    words = [f"term{i}" for i in range(120)]
    text = " ".join(words)

    chunks = chunk_text(text, chunk_size=50, overlap=10, page=2, start_index=3)

    assert len(chunks) == 3
    assert [c.chunk_index for c in chunks] == [3, 4, 5]
    assert all(c.page == 2 for c in chunks)
    assert chunks[0].token_count == 50
    assert chunks[1].token_count == 50
    assert chunks[2].token_count == 40

    # Verify exact 10-token overlap between adjacent chunks
    tokens_0 = chunks[0].text.split()
    tokens_1 = chunks[1].text.split()
    assert tokens_0[-10:] == tokens_1[:10]


def test_chunk_text_empty_and_validation():
    assert chunk_text("   \n\t ") == []

    with pytest.raises(ValueError):
        chunk_text("hello world", chunk_size=0, overlap=0)

    with pytest.raises(ValueError):
        chunk_text("hello world", chunk_size=50, overlap=50)


def test_parse_markdown_and_default_500_token_chunks(tmp_path: Path):
    body = " ".join(f"concept{i}" for i in range(1050))
    md_path = tmp_path / "notes.md"
    md_path.write_text(body, encoding="utf-8")

    chunks = parse_and_chunk_file(md_path)
    assert len(chunks) == 3
    assert chunks[0].token_count == 500
    assert count_tokens(chunks[0].text) == 500
    assert chunks[1].text.split()[:50] == chunks[0].text.split()[-50:]


def test_unsupported_extension_raises(tmp_path: Path):
    bad_file = tmp_path / "slides.docx"
    bad_file.write_text("dummy", encoding="utf-8")

    with pytest.raises(ValueError):
        parse_and_chunk_file(bad_file)
