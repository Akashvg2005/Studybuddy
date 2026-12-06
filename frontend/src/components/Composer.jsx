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
      className="bg-[#fffdf8] border border-[#e4ddcf] rounded-[28px] shadow-warm-lg p-2 flex items-end gap-2 focus-within:border-[#c4552b] transition-colors"
    >
      <button
        type="button"
        onClick={onAttach}
        aria-label="Attach or upload study notes"
        title="Upload notes"
        className="min-h-[44px] min-w-[44px] rounded-full bg-[#efeae0] text-[#201d18] hover:bg-[#e4ddcf] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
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
        className="flex-1 min-w-0 max-h-[160px] resize-none bg-transparent py-2.5 px-1 text-[14.5px] text-[#201d18] placeholder-[#8d8577] focus:outline-none leading-relaxed"
      />

      <button
        type="submit"
        disabled={!isStreaming && !canSend}
        aria-label={isStreaming ? "Stop streaming answer" : "Send message"}
        title={isStreaming ? "Stop" : "Send"}
        style={{ transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)" }}
        className={`min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center transition-all duration-250 shrink-0 ${
          isStreaming
            ? "bg-[#c4552b] text-[#fffdf8] cursor-pointer"
            : canSend
              ? "bg-[#201d18] text-[#fffdf8] hover:bg-[#353028] cursor-pointer"
              : "bg-[#efeae0] text-[#8d8577] cursor-not-allowed"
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
