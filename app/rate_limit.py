"""Thread-safe sliding-window rate limiter for cost-sensitive endpoints."""

from __future__ import annotations

import math
import os
import threading
import time
from collections import deque
from typing import Callable


class SlidingWindowRateLimiter:
    """In-memory per-key sliding-window rate limiter."""

    def __init__(
        self,
        max_requests: int = 20,
        window_seconds: int = 60,
        clock: Callable[[], float] | None = None,
    ) -> None:
        if max_requests <= 0:
            raise ValueError("max_requests must be positive.")
        if window_seconds <= 0:
            raise ValueError("window_seconds must be positive.")
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self._clock = clock or time.monotonic
        self._hits: dict[str, deque[float]] = {}
        self._lock = threading.Lock()

    def check(self, key: str) -> tuple[bool, int]:
        """Record an attempt for ``key`` and return ``(allowed, retry_after_seconds)``."""
        now = self._clock()
        cutoff = now - self.window_seconds
        with self._lock:
            bucket = self._hits.setdefault(key, deque())
            while bucket and bucket[0] <= cutoff:
                bucket.popleft()

            if len(bucket) >= self.max_requests:
                retry_after = max(1, int(math.ceil(bucket[0] + self.window_seconds - now)))
                return False, retry_after

            bucket.append(now)
            return True, 0


def build_ask_rate_limiter() -> SlidingWindowRateLimiter:
    """Construct the `/api/ask` rate limiter from environment variables."""
    max_req = int(os.environ.get("ASK_RATE_LIMIT_MAX", "20"))
    window_sec = int(os.environ.get("ASK_RATE_LIMIT_WINDOW_SECONDS", "60"))
    return SlidingWindowRateLimiter(max_requests=max_req, window_seconds=window_sec)
