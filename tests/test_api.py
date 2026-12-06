"""End-to-end FastAPI route tests using a temporary StudyStore and test embedder."""

from pathlib import Path

from fastapi.testclient import TestClient

from app.llm import FallbackLLMClient
from app.main import create_app
from app.store import StudyStore
from tests.test_retrieval import DeterministicKeywordEmbedder


def make_minimal_pdf(text: str) -> bytes:
    """Build a valid single-page PDF containing ``text`` readable by pypdf."""
    escaped = text.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")
    stream = f"BT\n/F1 12 Tf\n72 720 Td\n({escaped}) Tj\nET\n".encode("latin-1")

    objects = [
        b"1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
        b"2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
        b"3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] "
        b"/Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n",
        f"4 0 obj\n<< /Length {len(stream)} >>\nstream\n".encode("latin-1")
        + stream
        + b"endstream\nendobj\n",
        b"5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    ]

    pdf = bytearray(b"%PDF-1.4\n")
    offsets = [0]
    for obj in objects:
        offsets.append(len(pdf))
        pdf.extend(obj)

    xref_pos = len(pdf)
    pdf.extend(f"xref\n0 {len(objects) + 1}\n".encode("latin-1"))
    pdf.extend(b"0000000000 65535 f \n")
    for off in offsets[1:]:
        pdf.extend(f"{off:010d} 00000 n \n".encode("latin-1"))
    pdf.extend(
        f"trailer\n<< /Size {len(objects) + 1} /Root 1 0 R >>\nstartxref\n{xref_pos}\n%%EOF\n".encode(
            "latin-1"
        )
    )
    return bytes(pdf)


def test_full_api_flow(tmp_path: Path):
    store = StudyStore(data_dir=tmp_path / "data")
    app = create_app(
        store=store,
        embedder=DeterministicKeywordEmbedder(),
        llm=FallbackLLMClient(),
    )
    client = TestClient(app)

    health = client.get("/api/health")
    assert health.status_code == 200
    assert health.json()["status"] == "ok"

    assert client.get("/").status_code == 200
    assert client.get("/map").status_code == 200
    assert client.get("/index.html").status_code == 200
    assert client.get("/favicon.ico").status_code == 204
    assert client.get("/api/does-not-exist").status_code == 404

    pdf_bytes = make_minimal_pdf(
        "Transformers rely on self-attention mechanisms to model long-range sequence dependencies."
    )
    up_pdf = client.post(
        "/api/upload",
        files={"file": ("transformers.pdf", pdf_bytes, "application/pdf")},
    )
    assert up_pdf.status_code == 200
    assert up_pdf.json()["document"]["num_chunks"] == 1

    md_bytes = (
        b"Mitochondria produce cellular ATP through oxidative phosphorylation.\n\n"
        b"Chloroplasts convert solar energy into glucose during photosynthesis."
    )
    up_md = client.post(
        "/api/upload",
        files={"file": ("biology.md", md_bytes, "text/markdown")},
    )
    assert up_md.status_code == 200

    map_res = client.get("/api/map")
    assert map_res.status_code == 200
    map_data = map_res.json()
    assert len(map_data["nodes"]) == 2
    assert len(map_data["clusters"]) >= 1

    ask_res = client.post(
        "/api/ask",
        json={"question": "How do transformers model long-range dependencies?", "top_k": 2},
    )
    assert ask_res.status_code == 200
    ask_data = ask_res.json()
    assert ask_data["citations"][0]["source_file"] == "transformers.pdf"

    chunk_id = ask_data["citations"][0]["chunk_id"]
    chunk_res = client.get(f"/api/chunks/{chunk_id}")
    assert chunk_res.status_code == 200
    assert len(chunk_res.json()["questions"]) == 1

    clusters_res = client.get("/api/quiz/clusters")
    assert clusters_res.status_code == 200
    first_cluster_id = clusters_res.json()["clusters"][0]["id"]

    quiz_gen = client.post(
        "/api/quiz/generate",
        json={"cluster_id": first_cluster_id, "num_questions": 5},
    )
    assert quiz_gen.status_code == 200
    quiz_payload = quiz_gen.json()
    assert len(quiz_payload["questions"]) == 5

    check_res = client.post(
        "/api/quiz/check",
        json={
            "quiz_id": quiz_payload["quiz_id"],
            "question_id": quiz_payload["questions"][0]["id"],
            "answer": "wrong",
        },
    )
    assert check_res.status_code == 200
    assert "correct_answer" in check_res.json()

    submit_res = client.post(
        "/api/quiz/submit",
        json={"quiz_id": quiz_payload["quiz_id"], "answers": {}},
    )
    assert submit_res.status_code == 200

    dash_res = client.get("/api/dashboard")
    assert dash_res.status_code == 200
    dash = dash_res.json()
    assert dash["summary"]["total_documents"] == 2
    assert dash["summary"]["total_quizzes"] == 1
    assert dash["summary"]["total_notes"] == 1
