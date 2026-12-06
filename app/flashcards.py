"""SM-2 spaced-repetition scheduler and study-session selector for StudyBuddy flashcards."""

from __future__ import annotations

from datetime import datetime, timedelta, timezone
from typing import Any

RATING_LABELS = {
    1: "Again",
    2: "Hard",
    3: "Good",
    4: "Easy",
}

# Maps 1..4 recall ratings onto a 0..100 mastery percentage for cross-app feedback.
RATING_SCORE_PCT = {
    1: 15.0,
    2: 55.0,
    3: 85.0,
    4: 100.0,
}


def utc_now() -> datetime:
    """Return current timezone-aware UTC datetime."""
    return datetime.now(timezone.utc)


def parse_iso_utc(raw: str | None) -> datetime | None:
    """Parse an ISO-8601 timestamp string into a UTC-aware datetime."""
    if not raw:
        return None
    try:
        dt = datetime.fromisoformat(raw.replace("Z", "+00:00"))
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc)
    except ValueError:
        return None


def compute_sm2(
    card: dict[str, Any],
    rating: int,
    now: datetime | None = None,
) -> dict[str, Any]:
    """Compute the next SM-2 schedule for ``card`` given ``rating`` (1=Again..4=Easy)."""
    if rating not in (1, 2, 3, 4):
        raise ValueError("Rating must be 1 (Again), 2 (Hard), 3 (Good), or 4 (Easy).")

    current_time = now or utc_now()
    ease = float(card.get("ease_factor") or 2.5)
    interval = float(card.get("interval_days") or 0.0)
    reps = int(card.get("repetitions") or 0)
    lapses = int(card.get("lapses") or 0)

    if rating == 1:
        # Forgot: reset repetitions, shorten ease, bring back in 10 minutes
        next_reps = 0
        next_interval = 0.0
        next_ease = max(1.3, round(ease - 0.2, 2))
        next_lapses = lapses + 1
        delta = timedelta(minutes=10)
    elif rating == 2:
        # Hard: modest growth, slight ease penalty
        next_reps = reps + 1
        next_interval = 0.5 if reps == 0 else max(1.0, round(interval * 1.2, 2))
        next_ease = max(1.3, round(ease - 0.15, 2))
        next_lapses = lapses
        delta = timedelta(days=next_interval)
    elif rating == 3:
        # Good: standard SM-2 spacing
        next_reps = reps + 1
        if reps == 0:
            next_interval = 1.0
        elif reps == 1:
            next_interval = 3.0
        else:
            next_interval = max(1.0, round(interval * ease, 2))
        next_ease = ease
        next_lapses = lapses
        delta = timedelta(days=next_interval)
    else:
        # Easy: accelerated spacing + ease boost
        next_reps = reps + 1
        if reps == 0:
            next_interval = 4.0
        elif reps == 1:
            next_interval = 6.0
        else:
            next_interval = max(2.0, round(interval * ease * 1.3, 2))
        next_ease = min(3.2, round(ease + 0.15, 2))
        next_lapses = lapses
        delta = timedelta(days=next_interval)

    next_review = current_time + delta
    return {
        "ease_factor": next_ease,
        "interval_days": next_interval,
        "repetitions": next_reps,
        "lapses": next_lapses,
        "last_rating": rating,
        "last_reviewed_at": current_time.isoformat(),
        "next_review_at": next_review.isoformat(),
    }


def format_interval_hint(delta_days: float, rating: int) -> str:
    """Format a compact human-readable interval label for rating buttons."""
    if rating == 1:
        return "10m"
    if delta_days < 1.0:
        hours = max(1, round(delta_days * 24))
        return f"{hours}h"
    days = round(delta_days)
    if days >= 30:
        return f"{round(days / 30)}mo"
    return f"{days}d"


def attach_card_schedule_meta(
    card: dict[str, Any],
    now: datetime | None = None,
) -> dict[str, Any]:
    """Return a copy of ``card`` enriched with ``is_due``, ``is_new``, and ``interval_hints``."""
    current_time = now or utc_now()
    reps = int(card.get("repetitions") or 0)
    lapses = int(card.get("lapses") or 0)
    next_dt = parse_iso_utc(card.get("next_review_at"))
    is_new = reps == 0 and lapses == 0 and not card.get("last_reviewed_at")
    is_due = (not is_new) and (next_dt is None or next_dt <= current_time)

    hints = {}
    for r in (1, 2, 3, 4):
        sim = compute_sm2(card, r, now=current_time)
        hints[str(r)] = format_interval_hint(sim["interval_days"], r)

    return {
        **card,
        "is_new": is_new,
        "is_due": is_due,
        "interval_hints": hints,
    }


def select_study_session(
    cards: list[dict[str, Any]],
    cluster_id: int | None = None,
    max_cards: int = 12,
    new_limit: int = 4,
    now: datetime | None = None,
) -> dict[str, Any]:
    """Select due cards (weakest first) mixed with a limited batch of new cards."""
    current_time = now or utc_now()
    filtered = [
        attach_card_schedule_meta(c, now=current_time)
        for c in cards
        if cluster_id is None or int(c.get("cluster_id", -1)) == int(cluster_id)
    ]

    due_cards = [c for c in filtered if c["is_due"]]
    due_cards.sort(
        key=lambda c: (
            float(c.get("ease_factor") or 2.5),
            -int(c.get("lapses") or 0),
            c.get("next_review_at") or "",
        )
    )

    new_cards = [c for c in filtered if c["is_new"]]
    new_cards.sort(key=lambda c: (c.get("created_at") or "", c.get("id") or ""))

    session_cards: list[dict[str, Any]] = due_cards[:max_cards]
    remaining_slots = max(0, max_cards - len(session_cards))
    mix_new = new_cards[: min(new_limit, remaining_slots)]
    session_cards.extend(mix_new)

    return {
        "cards": session_cards,
        "stats": {
            "total": len(filtered),
            "due_count": len(due_cards),
            "new_count": len(new_cards),
            "session_count": len(session_cards),
        },
    }
