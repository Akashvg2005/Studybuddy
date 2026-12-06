import React, { useRef } from "react";
import { ArrowUp, Paperclip, Square } from "lucide-react";

export function Composer({
  value,
  onChange,
  onSend,
  onStop,
  onAttach,
  onUploadFiles,
  isStreaming,
  disabled,
  isUploading = false,
  documentCount = 0,
  uploadLimits = { maxFileSizeMB: 10, maxFilesPerUser: 15, maxBatchFiles: 3 },
}) {
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const maxFiles = uploadLimits?.maxFilesPerUser ?? 15;
  const maxMB = uploadLimits?.maxFileSizeMB ?? 10;
  const atFileLimit = documentCount >= maxFiles;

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

  const handleAttachClick = () => {
    if (isUploading) return;
    if (onUploadFiles && fileInputRef.current) {
      fileInputRef.current.click();
    } else {
      onAttach?.();
    }
  };

  const canSend = value.trim().length > 0 && !disabled;

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#1f2024] border border-[#2f3137] rounded-[28px] shadow-warm-lg p-2 flex items-end gap-2 focus-within:border-[#d6b88d] transition-colors"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.md,.txt"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) {
            onUploadFiles?.(Array.from(e.target.files));
            e.target.value = "";
          }
        }}
      />

      <button
        type="button"
        onClick={handleAttachClick}
        disabled={isUploading}
        aria-label={
          atFileLimit
            ? `File limit reached (${documentCount}/${maxFiles})`
            : `Upload PDF, .md, or .txt notes (max ${maxMB} MB)`
        }
        title={
          atFileLimit
            ? `Limit reached (${documentCount}/${maxFiles} files)`
            : `Attach notes (${documentCount}/${maxFiles} · max ${maxMB} MB)`
        }
        className={`min-h-[44px] px-3 rounded-full border flex items-center justify-center gap-1.5 transition-all duration-200 shrink-0 ${
          isUploading
            ? "bg-[#111214] border-[#2f3137] text-[#878073] cursor-wait"
            : atFileLimit
              ? "bg-[#301f1b]/60 border-[#d47459]/40 text-[#d47459] hover:bg-[#301f1b] cursor-pointer"
              : "bg-[#111214] border-[#2f3137] text-[#f2ece1] hover:border-[#d6b88d] hover:text-[#d6b88d] active:scale-[0.95] cursor-pointer"
        }`}
      >
        <Paperclip className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline text-[12px] font-medium">
          {isUploading ? "Uploading..." : atFileLimit ? `${documentCount}/${maxFiles}` : "Upload"}
        </span>
      </button>

      <textarea
        ref={textareaRef}
        rows={1}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Ask a question about your notes, or drop a file here..."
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
