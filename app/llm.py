"""LLM provider interface and implementations for StudyBuddy.

Provides an abstract ``LLMClient`` interface with:
- ``AnthropicLLMClient``: uses ``ANTHROPIC_API_KEY`` from the environment.
- ``GeminiLLMClient``: uses ``GEMINI_API_KEY`` (or ``GOOGLE_API_KEY``) via ``google-genai``.
- ``FallbackLLMClient``: returns retrieved passages directly without generation
  and generates template-based quiz questions when no API key is configured.
"""

from __future__ import annotations

import json
import os
import re
from abc import ABC, abstractmethod
from collections import Counter
from typing import Any

# Common English stopwords used by the template-based quiz fallback.
_STOPWORDS = {
    "the", "and", "for", "that", "with", "this", "from", "are", "was", "were",
    "have", "has", "had", "not", "but", "they", "their", "them", "these", "those",
    "which", "when", "where", "while", "what", "who", "whom", "whose", "will",
    "would", "could", "should", "into", "about", "after", "before", "above",
    "below", "between", "through", "during", "such", "than", "then", "also",
    "only", "other", "some", "more", "most", "very", "just", "each", "both",
    "because", "being", "been", "can", "may", "might", "must", "does", "did",
    "doing", "its", "it's", "you", "your", "our", "out", "over", "under", "use",
    "used", "using", "one", "two", "three", "first", "second", "many", "much",
}


class LLMClient(ABC):
    """Interface for answer generation and quiz creation."""

    is_configured: bool = False
    provider_name: str = "base"

    @abstractmethod
    def answer_question(self, question: str, contexts: list[dict[str, Any]]) -> str:
        """Answer ``question`` grounded strictly in ``contexts``."""

    @abstractmethod
    def generate_quiz(
        self,
        cluster_label: str,
        passages: list[dict[str, Any]],
        num_questions: int = 5,
    ) -> list[dict[str, Any]]:
        """Generate ``num_questions`` study questions from cluster ``passages``."""


def _build_qa_prompts(question: str, contexts: list[dict[str, Any]]) -> tuple[str, str]:
    """Build grounded RAG prompts when contexts exist, or general study-tutor prompts."""
    if not contexts:
        system_prompt = (
            "You are StudyBuddy, a helpful and concise AI study assistant. "
            "No matching uploaded notes were found for this question, so answer clearly "
            "using general knowledge. Mention briefly at the end that the user can upload "
            "notes if they want answers cited from their own materials."
        )
        return system_prompt, f"Question: {question}"

    formatted_contexts = []
    for idx, ctx in enumerate(contexts, start=1):
        source = ctx.get("source_file", "unknown")
        page = ctx.get("page", 1)
        chunk_idx = ctx.get("chunk_index", 0)
        text = ctx.get("text", "").strip()
        formatted_contexts.append(
            f"[{idx}] Source: {source} (page {page}, chunk {chunk_idx})\n{text}"
        )

    system_prompt = (
        "You are StudyBuddy, a concise and accurate study assistant. "
        "Answer the user's question using ONLY the provided note passages. "
        "Cite passage numbers inline like [1], [2]. "
        "If the passages do not contain enough information to answer fully, "
        "state clearly what is missing rather than inventing facts."
    )
    user_prompt = (
        "Retrieved note passages:\n\n"
        + "\n\n---\n\n".join(formatted_contexts)
        + f"\n\nQuestion: {question}"
    )
    return system_prompt, user_prompt


def _build_quiz_prompts(
    cluster_label: str,
    passages: list[dict[str, Any]],
    num_questions: int,
) -> tuple[str, str, list[dict[str, Any]]]:
    """Build grounded system and user prompts for MCQ quiz generation."""
    sampled = passages[:8]
    context_block = "\n\n".join(
        f"[Chunk {p.get('chunk_id', i)}] ({p.get('source_file', 'note')} p.{p.get('page', 1)}): "
        f"{p.get('text', '').strip()}"
        for i, p in enumerate(sampled, start=1)
    )
    system_prompt = (
        "You are a study quiz generator. Create clear multiple-choice study questions "
        "grounded strictly in the provided passages. Return ONLY valid JSON."
    )
    user_prompt = (
        f"Topic cluster: {cluster_label}\n"
        f"Generate exactly {num_questions} multiple-choice questions as a JSON array.\n"
        "Each item must have keys:\n"
        '- "id": string like "q1", "q2", ...\n'
        '- "type": "mcq"\n'
        '- "question": string\n'
        '- "options": array of 4 concise answer strings (without A/B/C/D prefixes)\n'
        '- "correct_answer": exact string matching one entry in "options"\n'
        '- "explanation": 1-2 sentence explanation citing the concept from the notes\n'
        '- "source_chunk_id": string chunk_id from the passages\n\n'
        f"Passages:\n{context_block}"
    )
    return system_prompt, user_prompt, sampled


def _normalize_quiz_response(
    raw: str,
    cluster_label: str,
    passages: list[dict[str, Any]],
    sampled: list[dict[str, Any]],
    num_questions: int,
) -> list[dict[str, Any]]:
    """Parse JSON quiz output or fall back to template questions."""
    parsed = _extract_json_array(raw)
    if not parsed:
        return FallbackLLMClient().generate_quiz(cluster_label, passages, num_questions)

    normalized: list[dict[str, Any]] = []
    for idx, item in enumerate(parsed[:num_questions], start=1):
        options = [str(opt).strip() for opt in item.get("options", []) if str(opt).strip()]
        correct = str(item.get("correct_answer", "")).strip()
        if options and correct not in options:
            correct = options[0]
        normalized.append(
            {
                "id": str(item.get("id") or f"q{idx}"),
                "type": "mcq" if len(options) >= 2 else "short",
                "question": str(item.get("question", "")).strip(),
                "options": options[:4],
                "correct_answer": correct,
                "explanation": str(item.get("explanation", "")).strip(),
                "source_chunk_id": str(
                    item.get("source_chunk_id") or sampled[0].get("chunk_id", "")
                ),
            }
        )
    return normalized


class AnthropicLLMClient(LLMClient):
    """Anthropic Claude implementation configured via ``ANTHROPIC_API_KEY``."""

    is_configured = True
    provider_name = "anthropic"

    def __init__(self, api_key: str, model: str | None = None) -> None:
        if not api_key:
            raise ValueError("ANTHROPIC_API_KEY must be non-empty.")
        import anthropic  # Imported lazily so fallback/tests work without setup

        self._client = anthropic.Anthropic(api_key=api_key)
        self.model = model or os.environ.get("ANTHROPIC_MODEL", "claude-sonnet-4-20250514")

    def answer_question(self, question: str, contexts: list[dict[str, Any]]) -> str:
        system_prompt, user_prompt = _build_qa_prompts(question, contexts)
        response = self._client.messages.create(
            model=self.model,
            max_tokens=900,
            system=system_prompt,
            messages=[{"role": "user", "content": user_prompt}],
        )
        parts = [block.text for block in response.content if getattr(block, "type", "") == "text"]
        return "\n".join(parts).strip()

    def generate_quiz(
        self,
        cluster_label: str,
        passages: list[dict[str, Any]],
        num_questions: int = 5,
    ) -> list[dict[str, Any]]:
        if not passages:
            return []

        system_prompt, user_prompt, sampled = _build_quiz_prompts(
            cluster_label, passages, num_questions
        )
        response = self._client.messages.create(
            model=self.model,
            max_tokens=1600,
            system=system_prompt,
            messages=[{"role": "user", "content": user_prompt}],
        )
        raw = "\n".join(
            block.text for block in response.content if getattr(block, "type", "") == "text"
        ).strip()
        return _normalize_quiz_response(raw, cluster_label, passages, sampled, num_questions)


class GeminiLLMClient(LLMClient):
    """Google Gemini implementation configured via ``GEMINI_API_KEY``."""

    is_configured = True
    provider_name = "gemini"

    def __init__(self, api_key: str, model: str | None = None) -> None:
        if not api_key:
            raise ValueError("GEMINI_API_KEY must be non-empty.")
        from google import genai

        self._client = genai.Client(api_key=api_key)
        self.model = model or os.environ.get("GEMINI_MODEL", "gemini-3.5-flash-lite")

    def answer_question(self, question: str, contexts: list[dict[str, Any]]) -> str:
        from google.genai import types

        system_prompt, user_prompt = _build_qa_prompts(question, contexts)
        response = self._client.models.generate_content(
            model=self.model,
            contents=user_prompt,
            config=types.GenerateContentConfig(
                system_instruction=system_prompt,
                temperature=0.2,
                max_output_tokens=900,
            ),
        )
        return (response.text or "").strip()

    def generate_quiz(
        self,
        cluster_label: str,
        passages: list[dict[str, Any]],
        num_questions: int = 5,
    ) -> list[dict[str, Any]]:
        if not passages:
            return []

        from google.genai import types

        system_prompt, user_prompt, sampled = _build_quiz_prompts(
            cluster_label, passages, num_questions
        )
        response = self._client.models.generate_content(
            model=self.model,
            contents=user_prompt,
            config=types.GenerateContentConfig(
                system_instruction=system_prompt,
                temperature=0.3,
                max_output_tokens=1600,
                response_mime_type="application/json",
            ),
        )
        raw = (response.text or "").strip()
        return _normalize_quiz_response(raw, cluster_label, passages, sampled, num_questions)


class FallbackLLMClient(LLMClient):
    """No-key fallback: returns retrieved passages directly and builds template quizzes."""

    is_configured = False
    provider_name = "fallback"

    def answer_question(self, question: str, contexts: list[dict[str, Any]]) -> str:
        if not contexts:
            return (
                "No relevant passages were found in your uploaded notes. "
                "Upload study notes first, then ask a question."
            )

        lines = [
            "No LLM API key is set (ANTHROPIC_API_KEY or GEMINI_API_KEY) — showing the top retrieved passages from your notes without generation:",
            "",
        ]
        for idx, ctx in enumerate(contexts, start=1):
            source = ctx.get("source_file", "unknown")
            page = ctx.get("page", 1)
            score = ctx.get("score")
            snippet = " ".join(ctx.get("text", "").split())
            if len(snippet) > 360:
                snippet = snippet[:357].rstrip() + "..."
            score_str = f" · relevance {score:.0%}" if isinstance(score, (int, float)) else ""
            lines.append(f"[{idx}] {source} (p.{page}{score_str}): {snippet}")
        return "\n".join(lines)

    def generate_quiz(
        self,
        cluster_label: str,
        passages: list[dict[str, Any]],
        num_questions: int = 5,
    ) -> list[dict[str, Any]]:
        if not passages:
            return []

        sentence_records: list[tuple[str, str, str]] = []
        vocab_counts: Counter[str] = Counter()

        for p in passages:
            text = p.get("text", "")
            chunk_id = str(p.get("chunk_id", ""))
            source = str(p.get("source_file", "note"))
            words = re.findall(r"\b[A-Za-z][A-Za-z0-9_-]{3,}\b", text)
            for w in words:
                low = w.lower()
                if low not in _STOPWORDS:
                    vocab_counts[w] += 1

            raw_sentences = re.split(r"(?<=[.!?])\s+|\n+", text)
            for sent in raw_sentences:
                cleaned = " ".join(sent.split()).strip()
                if len(cleaned) >= 30:
                    sentence_records.append((cleaned, chunk_id, source))

        if not sentence_records:
            for p in passages:
                cleaned = " ".join(p.get("text", "").split()).strip()
                if cleaned:
                    sentence_records.append(
                        (cleaned[:220], str(p.get("chunk_id", "")), str(p.get("source_file", "note")))
                    )

        vocab_pool = [term for term, _ in vocab_counts.most_common(40)]
        questions: list[dict[str, Any]] = []
        used_targets: set[str] = set()

        for idx in range(num_questions):
            sent, chunk_id, source = sentence_records[idx % len(sentence_records)]
            candidates = [
                w
                for w in re.findall(r"\b[A-Za-z][A-Za-z0-9_-]{3,}\b", sent)
                if w.lower() not in _STOPWORDS and w.lower() not in used_targets
            ]
            if not candidates:
                candidates = [
                    w
                    for w in re.findall(r"\b[A-Za-z][A-Za-z0-9_-]{3,}\b", sent)
                    if w.lower() not in _STOPWORDS
                ]

            if candidates:
                target = max(candidates, key=lambda w: (len(w), vocab_counts[w]))
                used_targets.add(target.lower())
                blanked = re.sub(
                    rf"\b{re.escape(target)}\b",
                    "______",
                    sent,
                    count=1,
                )
                distractors = [
                    term
                    for term in vocab_pool
                    if term.lower() != target.lower()
                    and term.lower() not in blanked.lower()
                ][:3]
                if len(distractors) >= 3:
                    options = _deterministic_shuffle([target] + distractors, seed=idx + len(sent))
                    questions.append(
                        {
                            "id": f"q{idx + 1}",
                            "type": "mcq",
                            "question": f"Fill in the missing term from your notes ({cluster_label}):\n\"{blanked}\"",
                            "options": options,
                            "correct_answer": target,
                            "explanation": f"From {source}: \"{sent}\"",
                            "source_chunk_id": chunk_id,
                        }
                    )
                    continue

            fallback_term = candidates[0] if candidates else cluster_label.split(",")[0].strip()
            questions.append(
                {
                    "id": f"q{idx + 1}",
                    "type": "short",
                    "question": f"Which key term completes this passage from {source}?\n\"{sent[:180]}\"",
                    "options": [],
                    "correct_answer": fallback_term,
                    "explanation": f"Reference excerpt from {source}: \"{sent}\"",
                    "source_chunk_id": chunk_id,
                }
            )

        return questions


def _deterministic_shuffle(items: list[str], seed: int) -> list[str]:
    """Deterministically rotate/sort options so the answer is not always first."""
    ordered = sorted(items, key=lambda s: s.lower())
    if not ordered:
        return ordered
    shift = seed % len(ordered)
    return ordered[shift:] + ordered[:shift]


def _extract_json_array(raw: str) -> list[dict[str, Any]]:
    """Extract a JSON array from an LLM response, stripping markdown fences if present."""
    cleaned = raw.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```[a-zA-Z]*\n?", "", cleaned)
        cleaned = re.sub(r"\n?```$", "", cleaned).strip()
    try:
        data = json.loads(cleaned)
        return data if isinstance(data, list) else []
    except json.JSONDecodeError:
        match = re.search(r"\[.*\]", cleaned, flags=re.DOTALL)
        if not match:
            return []
        try:
            data = json.loads(match.group(0))
            return data if isinstance(data, list) else []
        except json.JSONDecodeError:
            return []


def get_llm_client() -> LLMClient:
    """Select LLM client from environment variables.

    Defaults to Anthropic when ``ANTHROPIC_API_KEY`` is set, supports Gemini
    via ``GEMINI_API_KEY`` (or ``LLM_PROVIDER=gemini``), and falls back to
    ``FallbackLLMClient`` when no API key is configured.
    """
    preferred = os.environ.get("LLM_PROVIDER", "").strip().lower()
    anthropic_key = os.environ.get("ANTHROPIC_API_KEY", "").strip()
    gemini_key = (
        os.environ.get("GEMINI_API_KEY", "").strip()
        or os.environ.get("GOOGLE_API_KEY", "").strip()
    )

    if preferred == "gemini" and gemini_key:
        return GeminiLLMClient(api_key=gemini_key)
    if preferred == "anthropic" and anthropic_key:
        return AnthropicLLMClient(api_key=anthropic_key)
    if preferred == "fallback":
        return FallbackLLMClient()

    if anthropic_key:
        return AnthropicLLMClient(api_key=anthropic_key)
    if gemini_key:
        return GeminiLLMClient(api_key=gemini_key)
    return FallbackLLMClient()
