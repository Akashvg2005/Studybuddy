"""Firebase Authentication helpers and FastAPI bearer-token verification."""

from __future__ import annotations

import json
import os
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Callable

from fastapi import HTTPException
from google.auth.transport import requests as google_requests
from google.oauth2 import id_token as google_id_token

BASE_DIR = Path(__file__).resolve().parent.parent
DEFAULT_WEB_CONFIG_PATH = BASE_DIR / "firebase_web_config.json"

_HTTP_REQUEST = google_requests.Request()


@dataclass(frozen=True)
class AuthUser:
    """Verified authenticated user extracted from a Firebase ID token."""

    uid: str
    email: str = ""
    name: str = ""
    picture: str = ""
    id_token: str = ""


def load_firebase_web_config(config_path: Path | None = None) -> dict[str, Any] | None:
    """Load public Firebase Web App configuration if present."""
    path = Path(
        config_path
        or os.environ.get("FIREBASE_WEB_CONFIG_PATH", "")
        or DEFAULT_WEB_CONFIG_PATH
    )
    if not path.exists():
        return None
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict) or not data.get("projectId") or not data.get("apiKey"):
        return None
    return data


def verify_firebase_bearer(authorization: str | None, project_id: str) -> AuthUser:
    """Verify ``Authorization: Bearer <idToken>`` against Firebase Auth public certs."""
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(status_code=401, detail="Authentication required.")

    token = authorization.split(" ", 1)[1].strip()
    if not token:
        raise HTTPException(status_code=401, detail="Missing authentication token.")

    try:
        claims = google_id_token.verify_firebase_token(
            token,
            _HTTP_REQUEST,
            audience=project_id,
        )
    except Exception as exc:
        raise HTTPException(status_code=401, detail=f"Invalid or expired session: {exc}") from exc

    uid = str(claims.get("user_id") or claims.get("sub") or "").strip()
    if not uid:
        raise HTTPException(status_code=401, detail="Token missing user identifier.")

    return AuthUser(
        uid=uid,
        email=str(claims.get("email") or ""),
        name=str(claims.get("name") or claims.get("email") or "Learner"),
        picture=str(claims.get("picture") or ""),
        id_token=token,
    )


TokenVerifier = Callable[[str | None], AuthUser]
