import React, { useRef } from "react";
import { ArrowUp, Plus, Square } from "lucide-react";

export function Composer({
  value,
  onChange,
  onSend,
  onStop,
  onAttach,
  isStreaming,
  disabled,
}) {
  const textareaRef = useRef(null);

  const resize = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(160, el.scrollHeight)}px`;
  };

  const handleChange = (e) => {
    onChange(e.target.value);
    resize();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isStreaming && value.trim() && !disabled) {
        onSend();
        if (textareaRef.current) textareaRef.current.style.height = "auto";
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isStreaming) {
      onStop();
      return;
    }
    if (!value.trim() || disabled) return;
    onSend();
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };

  const canSend = value.trim().length > 0 && !disabled;

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#1f2024] border border-[#2f3137] rounded-[28px] shadow-warm-lg p-2 flex items-end gap-2 focus-within:border-[#d6b88d] transition-colors"
    >
      <button
        type="button"
        onClick={onAttach}
        aria-label="Attach or upload study notes"
        title="Upload notes"
        className="min-h-[44px] min-w-[44px] rounded-full bg-[#111214] border border-[#2f3137] text-[#f2ece1] hover:border-[#d6b88d] hover:text-[#d6b88d] active:scale-[0.94] flex items-center justify-center transition-all duration-200 shrink-0 cursor-pointer"
      >
        <Plus className="w-4 h-4" />
      </button>

      <textarea
        ref={textareaRef}
        rows={1}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Ask a question about your notes..."
        aria-label="Ask a question"
        className="flex-1 min-w-0 max-h-[160px] resize-none bg-transparent py-2.5 px-1 text-[14.5px] text-[#f2ece1] placeholder-[#878073] focus:outline-none leading-relaxed"
      />

      <button
        type="submit"
        disabled={!isStreaming && !canSend}
        aria-label={isStreaming ? "Stop streaming answer" : "Send message"}
        title={isStreaming ? "Stop" : "Send"}
        style={{ transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)" }}
        className={`min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center transition-all duration-250 shrink-0 ${
          isStreaming
            ? "bg-[#d47459] text-[#161719] active:scale-[0.94] cursor-pointer"
            : canSend
              ? "bg-[#d6b88d] text-[#161719] hover:bg-[#e5cba4] hover:-translate-y-0.5 active:scale-[0.95] cursor-pointer"
              : "bg-[#111214] text-[#878073] cursor-not-allowed"
        }`}
      >
        {isStreaming ? (
          <Square className="w-3.5 h-3.5 fill-current" />
        ) : (
          <ArrowUp className="w-4 h-4" />
        )}
      </button>
    </form>
  );
}
