"""FastAPI application and REST routes for StudyBuddy."""

from __future__ import annotations

import os
import re
import threading
import uuid
from pathlib import Path
from typing import Any

from fastapi import Depends, FastAPI, File, Header, HTTPException, Request, Response, UploadFile
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from starlette.concurrency import run_in_threadpool

from app.auth import (
    AuthUser,
    TokenVerifier,
    load_firebase_web_config,
    verify_firebase_bearer,
)
from app.cluster import cluster_and_project
from app.firestore_store import FirestoreStudyStore
from app.flashcards import (
    RATING_SCORE_PCT,
    attach_card_schedule_meta,
    compute_sm2,
    select_study_session,
)
from app.ingest import SUPPORTED_EXTENSIONS, Embedder, get_embedder, ingest_document
from app.llm import LLMClient, get_llm_client
from app.quiz import check_quiz_question, create_quiz, submit_quiz
from app.rag import ask_question
from app.rate_limit import (
    SlidingWindowRateLimiter,
    build_ask_rate_limiter,
    build_rate_limiter,
)

BASE_DIR = Path(__file__).resolve().parent.parent
STATIC_DIR = BASE_DIR / "static"


class AskRequest(BaseModel):
    question: str = Field(..., min_length=1, max_length=2000)
    top_k: int = Field(default=5, ge=1, le=12)


class QuizGenerateRequest(BaseModel):
    cluster_id: int = Field(..., ge=0)
    num_questions: int = Field(default=5, ge=1, le=10)


class QuizSubmitRequest(BaseModel):
    quiz_id: str = Field(..., min_length=1)
    answers: dict[str, str] = Field(default_factory=dict)


class QuizCheckRequest(BaseModel):
    quiz_id: str = Field(..., min_length=1)
    question_id: str = Field(..., min_length=1)
    answer: str = Field(default="")


class FlashcardDraftRequest(BaseModel):
    doc_id: str = Field(..., min_length=1)
    max_cards: int = Field(default=8, ge=1, le=20)


class FlashcardItemInput(BaseModel):
    question: str = Field(..., min_length=1, max_length=1000)
    answer: str = Field(..., min_length=1, max_length=2000)
    doc_id: str = Field(default="")
    chunk_id: str = Field(default="")
    cluster_id: int = Field(default=0)
    cluster_label: str = Field(default="Study Notes")
    source_file: str = Field(default="")
    page: int = Field(default=1, ge=1)
    source_passage: str = Field(default="")


class FlashcardBatchRequest(BaseModel):
    cards: list[FlashcardItemInput] = Field(..., min_length=1, max_length=50)


class FlashcardUpdateRequest(BaseModel):
    question: str = Field(..., min_length=1, max_length=1000)
    answer: str = Field(..., min_length=1, max_length=2000)


class FlashcardReviewRequest(BaseModel):
    rating: int = Field(..., ge=1, le=4)


def _sanitize_filename(filename: str) -> str:
    base = Path(filename or "untitled.txt").name
    cleaned = re.sub(r"[^A-Za-z0-9._-]+", "_", base).strip("._")
    return cleaned or "document.txt"


def recompute_map(store: Any, user_id: str = "local", id_token: str = "") -> int:
    """Re-cluster all stored chunks for ``user_id`` and update 3D map layout."""
    chunk_ids, texts, embeddings, metadatas = store.get_all_chunks_for_clustering(
        user_id=user_id,
        id_token=id_token,
    )
    if not chunk_ids:
        store.save_clustering_result(
            [],
            [],
            cluster_and_project([], [], []),
            user_id=user_id,
            id_token=id_token,
        )
        return 0
    result = cluster_and_project(chunk_ids=chunk_ids, texts=texts, embeddings=embeddings)
    store.save_clustering_result(
        chunk_ids=chunk_ids,
        metadatas=metadatas,
        result=result,
        user_id=user_id,
        id_token=id_token,
    )
    return len(result.clusters)


def create_app(
    store: Any | None = None,
    embedder: Embedder | None = None,
    llm: LLMClient | None = None,
    firebase_config: dict[str, Any] | None = None,
    token_verifier: TokenVerifier | None = None,
    auth_required: bool | None = None,
    ask_rate_limiter: SlidingWindowRateLimiter | None = None,
    upload_rate_limiter: SlidingWindowRateLimiter | None = None,
    quiz_rate_limiter: SlidingWindowRateLimiter | None = None,
    max_documents_per_user: int | None = None,
) -> FastAPI:
    """Create and configure the StudyBuddy FastAPI application."""
    application = FastAPI(title="StudyBuddy", version="1.2.0")

    loaded_fb_config = (
        firebase_config
        if firebase_config is not None
        else (None if store is not None else load_firebase_web_config())
    )
    use_local_db = os.environ.get("STUDYBUDDY_LOCAL_DB", "").strip() == "1"

    if store is not None:
        active_store = store
    elif loaded_fb_config and not use_local_db:
        active_store = FirestoreStudyStore(project_id=loaded_fb_config["projectId"])
    else:
        from app.store import StudyStore

        active_store = StudyStore()

    if auth_required is not None:
        is_auth_required = auth_required
    elif token_verifier is not None:
        is_auth_required = True
    else:
        is_auth_required = bool(loaded_fb_config)

    if token_verifier is not None:
        active_verifier = token_verifier
    elif loaded_fb_config:
        project_id = loaded_fb_config["projectId"]
        active_verifier = lambda auth_hdr: verify_firebase_bearer(auth_hdr, project_id)
    else:
        active_verifier = None

    active_embedder = embedder or get_embedder()
    active_llm = llm or get_llm_client()
    active_ask_limiter = ask_rate_limiter or build_ask_rate_limiter()
    active_upload_limiter = upload_rate_limiter or build_rate_limiter("UPLOAD", default_max=10, default_window=60)
    active_quiz_limiter = quiz_rate_limiter or build_rate_limiter("QUIZ", default_max=10, default_window=60)
    max_upload_bytes = int(float(os.environ.get("MAX_UPLOAD_MB", "10")) * 1024 * 1024)
    max_chunks_per_doc = int(os.environ.get("MAX_CHUNKS_PER_DOC", "400"))
    active_max_documents = (
        max_documents_per_user
        if max_documents_per_user is not None
        else int(os.environ.get("MAX_DOCUMENTS_PER_USER", "15"))
    )
    ingest_lock = threading.Lock()

    application.state.store = active_store
    application.state.embedder = active_embedder
    application.state.llm = active_llm
    application.state.ingest_lock = ingest_lock
    application.state.auth_required = is_auth_required
    application.state.firebase_config = loaded_fb_config
    application.state.ask_rate_limiter = active_ask_limiter
    application.state.upload_rate_limiter = active_upload_limiter
    application.state.quiz_rate_limiter = active_quiz_limiter

    def _enforce_rate_limit(
        limiter: SlidingWindowRateLimiter,
        request: Request,
        user: AuthUser,
        endpoint_name: str,
    ) -> None:
        rate_key = user.uid if is_auth_required else (request.client.host if request.client else user.uid)
        allowed, retry_after = limiter.check(rate_key)
        if not allowed:
            raise HTTPException(
                status_code=429,
                detail=f"Rate limit exceeded for {endpoint_name}. Please wait {retry_after}s before trying again.",
                headers={"Retry-After": str(retry_after)},
            )

    def get_current_user(authorization: str | None = Header(default=None)) -> AuthUser:
        if not is_auth_required:
            return AuthUser(uid="local", email="local@studybuddy", name="Local Learner")
        if active_verifier is None:
            raise HTTPException(status_code=500, detail="Auth verifier not configured.")
        return active_verifier(authorization)

    if STATIC_DIR.exists():
        application.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")

    @application.get("/", include_in_schema=False)
    def serve_index() -> FileResponse:
        index_path = STATIC_DIR / "index.html"
        if not index_path.exists():
            raise HTTPException(status_code=404, detail="Frontend assets not found.")
        return FileResponse(
            str(index_path),
            headers={
                "Cache-Control": "no-cache, no-store, must-revalidate",
                "Pragma": "no-cache",
            },
        )

    @application.get("/api/health")
    def health() -> dict[str, Any]:
        current_llm: LLMClient = application.state.llm
        db_backend = "firestore" if isinstance(active_store, FirestoreStudyStore) else "sqlite"
        return {
            "status": "ok",
            "has_llm_key": current_llm.is_configured,
            "llm_provider": current_llm.provider_name,
            "embedding_provider": getattr(application.state.embedder, "provider_name", "local"),
            "auth_enabled": is_auth_required,
            "db_backend": db_backend,
            "limits": {
                "max_upload_mb": round(max_upload_bytes / (1024 * 1024), 2),
                "max_documents": active_max_documents,
                "max_chunks_per_doc": max_chunks_per_doc,
                "max_batch_files": 3,
                "supported_extensions": sorted(SUPPORTED_EXTENSIONS),
            },
        }

    @application.get("/api/auth/config")
    def auth_config() -> dict[str, Any]:
        return {
            "enabled": is_auth_required,
            "firebase": loaded_fb_config if is_auth_required else None,
        }

    @application.get("/api/auth/me")
    def auth_me(user: AuthUser = Depends(get_current_user)) -> dict[str, Any]:
        return {
            "uid": user.uid,
            "email": user.email,
            "name": user.name,
            "picture": user.picture,
        }

    @application.post("/api/upload")
    async def upload_file(
        request: Request,
        file: UploadFile = File(...),
        user: AuthUser = Depends(get_current_user),
    ) -> dict[str, Any]:
        _enforce_rate_limit(active_upload_limiter, request, user, "/upload")
        raw_name = file.filename or "untitled"
        suffix = Path(raw_name).suffix.lower()
        if suffix not in SUPPORTED_EXTENSIONS:
            raise HTTPException(
                status_code=400,
                detail=f"Unsupported file type '{suffix}'. Upload PDF, .md, or .txt files.",
            )

        if active_max_documents > 0:
            existing_docs = active_store.list_documents(
                user_id=user.uid,
                id_token=user.id_token,
            )
            if len(existing_docs) >= active_max_documents:
                raise HTTPException(
                    status_code=400,
                    detail=(
                        f"Upload limit reached: maximum {active_max_documents} files allowed. "
                        "Remove an existing document before uploading more."
                    ),
                )

        content = await file.read()
        if not content:
            raise HTTPException(status_code=400, detail="Uploaded file is empty.")
        if len(content) > max_upload_bytes:
            limit_mb = max(1, max_upload_bytes // (1024 * 1024)) if max_upload_bytes > 0 else 0
            raise HTTPException(
                status_code=413,
                detail=f"File exceeds the {limit_mb} MB upload limit.",
            )

        doc_id = str(uuid.uuid4())
        safe_name = _sanitize_filename(raw_name)
        dest_path = active_store.uploads_dir / f"{doc_id}_{safe_name}"
        dest_path.write_bytes(content)

        def _process_upload() -> dict[str, Any]:
            with ingest_lock:
                try:
                    chunks, embeddings = ingest_document(
                        dest_path,
                        embedder=application.state.embedder,
                        max_chunks=max_chunks_per_doc,
                    )
                except Exception as exc:
                    dest_path.unlink(missing_ok=True)
                    raise HTTPException(
                        status_code=400,
                        detail=f"Failed to parse '{raw_name}': {exc}",
                    ) from exc

                if not chunks:
                    dest_path.unlink(missing_ok=True)
                    raise HTTPException(
                        status_code=400,
                        detail=f"No extractable text found in '{raw_name}'.",
                    )

                doc_info = active_store.add_document(
                    doc_id=doc_id,
                    filename=Path(raw_name).name,
                    file_type=suffix.lstrip("."),
                    file_path=dest_path,
                    chunks=chunks,
                    embeddings=embeddings,
                    user_id=user.uid,
                    id_token=user.id_token,
                )
                cluster_count = recompute_map(
                    active_store,
                    user_id=user.uid,
                    id_token=user.id_token,
                )
                return {"document": doc_info, "total_clusters": cluster_count}

        return await run_in_threadpool(_process_upload)

    @application.get("/api/documents")
    def list_documents(user: AuthUser = Depends(get_current_user)) -> dict[str, Any]:
        return {
            "documents": active_store.list_documents(
                user_id=user.uid,
                id_token=user.id_token,
            )
        }

    @application.delete("/api/documents/{doc_id}")
    def delete_document(
        doc_id: str,
        user: AuthUser = Depends(get_current_user),
    ) -> dict[str, Any]:
        with ingest_lock:
            deleted = active_store.delete_document(
                doc_id,
                user_id=user.uid,
                id_token=user.id_token,
            )
            if not deleted:
                raise HTTPException(status_code=404, detail="Document not found.")
            cluster_count = recompute_map(
                active_store,
                user_id=user.uid,
                id_token=user.id_token,
            )
        return {"deleted": True, "total_clusters": cluster_count}

    @application.get("/api/map")
    def get_map(user: AuthUser = Depends(get_current_user)) -> dict[str, Any]:
        return active_store.get_map_data(user_id=user.uid, id_token=user.id_token)

    @application.get("/api/chunks/{chunk_id:path}")
    def get_chunk(
        chunk_id: str,
        user: AuthUser = Depends(get_current_user),
    ) -> dict[str, Any]:
        detail = active_store.get_chunk_detail(
            chunk_id,
            user_id=user.uid,
            id_token=user.id_token,
        )
        if not detail:
            raise HTTPException(status_code=404, detail="Chunk not found.")
        return detail

    @application.post("/api/ask")
    def ask(
        payload: AskRequest,
        request: Request,
        user: AuthUser = Depends(get_current_user),
    ) -> dict[str, Any]:
        _enforce_rate_limit(active_ask_limiter, request, user, "/ask")
        try:
            return ask_question(
                question=payload.question,
                store=active_store,
                embedder=application.state.embedder,
                llm=application.state.llm,
                top_k=payload.top_k,
                user_id=user.uid,
                id_token=user.id_token,
            )
        except ValueError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc
        except Exception as exc:
            raise HTTPException(status_code=500, detail=f"Failed to answer question: {exc}") from exc

    @application.get("/api/notes")
    def list_notes(user: AuthUser = Depends(get_current_user)) -> dict[str, Any]:
        return {"notes": active_store.list_notes(user_id=user.uid, id_token=user.id_token)}

    @application.get("/api/quiz/clusters")
    def list_quiz_clusters(user: AuthUser = Depends(get_current_user)) -> dict[str, Any]:
        return {
            "clusters": active_store.list_clusters_for_quiz(
                user_id=user.uid,
                id_token=user.id_token,
            )
        }

    @application.post("/api/quiz/generate")
    def generate_quiz_route(
        payload: QuizGenerateRequest,
        request: Request,
        user: AuthUser = Depends(get_current_user),
    ) -> dict[str, Any]:
        _enforce_rate_limit(active_quiz_limiter, request, user, "/quiz/generate")
        try:
            return create_quiz(
                cluster_id=payload.cluster_id,
                store=active_store,
                llm=application.state.llm,
                num_questions=payload.num_questions,
                user_id=user.uid,
                id_token=user.id_token,
            )
        except KeyError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc
        except ValueError as exc:
            raise HTTPException(status_code=400, detail=str(exc)) from exc

    @application.post("/api/quiz/check")
    def check_quiz_route(
        payload: QuizCheckRequest,
        user: AuthUser = Depends(get_current_user),
    ) -> dict[str, Any]:
        try:
            return check_quiz_question(
                quiz_id=payload.quiz_id,
                question_id=payload.question_id,
                user_answer=payload.answer,
                store=active_store,
                user_id=user.uid,
                id_token=user.id_token,
            )
        except KeyError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc

    @application.post("/api/quiz/submit")
    def submit_quiz_route(
        payload: QuizSubmitRequest,
        user: AuthUser = Depends(get_current_user),
    ) -> dict[str, Any]:
        try:
            return submit_quiz(
                quiz_id=payload.quiz_id,
                user_answers=payload.answers,
                store=active_store,
                user_id=user.uid,
                id_token=user.id_token,
            )
        except KeyError as exc:
            raise HTTPException(status_code=404, detail=str(exc)) from exc

    @application.get("/api/dashboard")
    def dashboard(user: AuthUser = Depends(get_current_user)) -> dict[str, Any]:
        return active_store.get_dashboard_data(user_id=user.uid, id_token=user.id_token)

    @application.get("/api/documents/{doc_id}/illustrations")
    def get_document_illustrations_route(
        doc_id: str,
        refresh: bool = False,
        user: AuthUser = Depends(get_current_user),
    ) -> dict[str, Any]:
        docs = active_store.list_documents(user_id=user.uid, id_token=user.id_token)
        doc_meta = next((d for d in docs if d["id"] == doc_id), None)
        if not doc_meta:
            raise HTTPException(status_code=404, detail="Document not found.")

        if not refresh:
            try:
                cached = active_store.get_document_illustrations(
                    doc_id, user_id=user.uid, id_token=user.id_token
                )
                if cached:
                    return {"document": doc_meta, **cached}
            except Exception:
                pass

        chunks = active_store.get_document_chunks(
            doc_id, user_id=user.uid, id_token=user.id_token
        )
        if not chunks:
            return {"document": doc_meta, "outline": [], "diagrams": []}

        generated = application.state.llm.generate_document_illustrations(
            doc_meta["filename"], chunks
        )
        try:
            active_store.save_document_illustrations(
                doc_id, generated, user_id=user.uid, id_token=user.id_token
            )
        except Exception:
            pass
        return {"document": doc_meta, **generated}

    @application.post("/api/flashcards/draft")
    def draft_flashcards_route(
        payload: FlashcardDraftRequest,
        user: AuthUser = Depends(get_current_user),
    ) -> dict[str, Any]:
        docs = active_store.list_documents(user_id=user.uid, id_token=user.id_token)
        doc_meta = next((d for d in docs if d["id"] == payload.doc_id), None)
        if not doc_meta:
            raise HTTPException(status_code=404, detail="Document not found.")

        chunks = active_store.get_document_chunks(
            payload.doc_id, user_id=user.uid, id_token=user.id_token
        )
        if not chunks:
            raise HTTPException(status_code=400, detail="Document has no indexed chunks.")

        drafts = application.state.llm.generate_flashcards(
            doc_meta["filename"], chunks, max_cards=payload.max_cards
        )
        return {"document": doc_meta, "drafts": drafts}

    @application.post("/api/flashcards/batch")
    def save_flashcards_batch_route(
        payload: FlashcardBatchRequest,
        user: AuthUser = Depends(get_current_user),
    ) -> dict[str, Any]:
        saved = active_store.save_flashcards(
            [c.model_dump() for c in payload.cards],
            user_id=user.uid,
            id_token=user.id_token,
        )
        enriched = [attach_card_schedule_meta(c) for c in saved]
        return {"saved": len(enriched), "cards": enriched}

    @application.get("/api/flashcards")
    def list_flashcards_route(
        cluster_id: int | None = None,
        doc_id: str | None = None,
        user: AuthUser = Depends(get_current_user),
    ) -> dict[str, Any]:
        all_cards = active_store.list_flashcards(
            user_id=user.uid, id_token=user.id_token
        )
        enriched_all = [attach_card_schedule_meta(c) for c in all_cards]

        by_topic: dict[int, dict[str, Any]] = {}
        for c in enriched_all:
            cid = int(c.get("cluster_id") or 0)
            entry = by_topic.setdefault(
                cid,
                {
                    "cluster_id": cid,
                    "cluster_label": c.get("cluster_label") or "Study Notes",
                    "due_count": 0,
                    "new_count": 0,
                    "total_count": 0,
                },
            )
            entry["total_count"] += 1
            if c["is_due"]:
                entry["due_count"] += 1
            if c["is_new"]:
                entry["new_count"] += 1

        topics = sorted(
            by_topic.values(),
            key=lambda t: (-t["due_count"], -t["new_count"], t["cluster_id"]),
        )
        filtered = [
            c
            for c in enriched_all
            if (cluster_id is None or int(c.get("cluster_id", -1)) == int(cluster_id))
            and (not doc_id or c.get("doc_id") == doc_id)
        ]
        return {
            "cards": filtered,
            "topics": topics,
            "total_due": sum(t["due_count"] for t in topics),
            "total_new": sum(t["new_count"] for t in topics),
            "total_cards": len(enriched_all),
        }

    @application.get("/api/flashcards/session")
    def get_flashcards_session_route(
        cluster_id: int | None = None,
        max_cards: int = 12,
        new_limit: int = 4,
        user: AuthUser = Depends(get_current_user),
    ) -> dict[str, Any]:
        all_cards = active_store.list_flashcards(
            user_id=user.uid, id_token=user.id_token
        )
        return select_study_session(
            all_cards,
            cluster_id=cluster_id,
            max_cards=max(1, min(30, max_cards)),
            new_limit=max(0, min(12, new_limit)),
        )

    @application.post("/api/flashcards/{card_id}/review")
    def review_flashcard_route(
        card_id: str,
        payload: FlashcardReviewRequest,
        user: AuthUser = Depends(get_current_user),
    ) -> dict[str, Any]:
        existing = active_store.get_flashcard(
            card_id, user_id=user.uid, id_token=user.id_token
        )
        if not existing:
            raise HTTPException(status_code=404, detail="Flashcard not found.")

        schedule = compute_sm2(existing, payload.rating)
        score_pct = RATING_SCORE_PCT[payload.rating]
        updated = active_store.record_flashcard_review(
            card_id=card_id,
            rating=payload.rating,
            schedule=schedule,
            score_pct=score_pct,
            user_id=user.uid,
            id_token=user.id_token,
        )
        enriched = attach_card_schedule_meta(updated or {**existing, **schedule})
        should_explain = payload.rating <= 2
        snippet = (enriched.get("source_passage") or enriched.get("answer") or "")[:180]
        explain_prompt = (
            f"I missed this flashcard ({enriched.get('cluster_label', 'Notes')}): "
            f"\"{enriched['question']}\". Explain the answer clearly using my source notes: \"{snippet}\""
        )
        return {
            "card": enriched,
            "should_explain": should_explain,
            "explain_prompt": explain_prompt if should_explain else "",
        }

    @application.put("/api/flashcards/{card_id}")
    def update_flashcard_route(
        card_id: str,
        payload: FlashcardUpdateRequest,
        user: AuthUser = Depends(get_current_user),
    ) -> dict[str, Any]:
        updated = active_store.update_flashcard(
            card_id,
            question=payload.question,
            answer=payload.answer,
            user_id=user.uid,
            id_token=user.id_token,
        )
        if not updated:
            raise HTTPException(status_code=404, detail="Flashcard not found.")
        return {"card": attach_card_schedule_meta(updated)}

    @application.delete("/api/flashcards/{card_id}")
    def delete_flashcard_route(
        card_id: str,
        user: AuthUser = Depends(get_current_user),
    ) -> dict[str, Any]:
        deleted = active_store.delete_flashcard(
            card_id, user_id=user.uid, id_token=user.id_token
        )
        if not deleted:
            raise HTTPException(status_code=404, detail="Flashcard not found.")
        return {"deleted": True}

    @application.get("/favicon.ico", include_in_schema=False)
    def favicon() -> Response:
        return Response(status_code=204)

    @application.get("/{full_path:path}", include_in_schema=False)
    def spa_fallback(full_path: str) -> FileResponse:
        if full_path == "api" or full_path.startswith("api/") or full_path.startswith("static/"):
            raise HTTPException(status_code=404, detail="Not found.")
        index_path = STATIC_DIR / "index.html"
        if not index_path.exists():
            raise HTTPException(status_code=404, detail="Frontend assets not found.")
        return FileResponse(
            str(index_path),
            headers={
                "Cache-Control": "no-cache, no-store, must-revalidate",
                "Pragma": "no-cache",
            },
        )

    return application


app = create_app()
