"""Unit tests for LLM client provider selection and fallback behavior."""

from app.llm import (
    AnthropicLLMClient,
    FallbackLLMClient,
    GeminiLLMClient,
    get_llm_client,
)


def test_get_llm_client_selection(monkeypatch):
    monkeypatch.delenv("ANTHROPIC_API_KEY", raising=False)
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)
    monkeypatch.delenv("GOOGLE_API_KEY", raising=False)
    monkeypatch.delenv("LLM_PROVIDER", raising=False)

    assert isinstance(get_llm_client(), FallbackLLMClient)

    monkeypatch.setenv("GEMINI_API_KEY", "test-gemini-key")
    gemini = get_llm_client()
    assert isinstance(gemini, GeminiLLMClient)
    assert gemini.is_configured is True

    # Anthropic remains the default when ANTHROPIC_API_KEY is set unless overridden.
    monkeypatch.setenv("ANTHROPIC_API_KEY", "test-anthropic-key")
    assert isinstance(get_llm_client(), AnthropicLLMClient)

    monkeypatch.setenv("LLM_PROVIDER", "gemini")
    assert isinstance(get_llm_client(), GeminiLLMClient)
