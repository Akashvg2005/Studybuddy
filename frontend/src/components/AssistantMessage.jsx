import React, { useState } from "react";
import { Check, Copy, MapPin, ThumbsUp } from "lucide-react";
import { CitationChip } from "./CitationChip";

function renderFormattedText(text, citations, onOpenSource) {
  const lines = (text || "").replace(/\r\n/g, "\n").split("\n");
  return lines.map((line, lineIdx) => {
    const parts = [];
    const tokenRe = /(\*\*[^*]+\*\*|`[^`]+`|\[\d+\])/g;
    let last = 0;
    let match;

    while ((match = tokenRe.exec(line)) !== null) {
      if (match.index > last) {
        parts.push(line.slice(last, match.index));
      }
      const tok = match[0];
      if (tok.startsWith("**") && tok.endsWith("**")) {
        parts.push(
          <strong key={`${lineIdx}-${match.index}`} className="font-semibold text-[#f2ece1]">
            {tok.slice(2, -2)}
          </strong>
        );
      } else if (tok.startsWith("`") && tok.endsWith("`")) {
        parts.push(
          <code
            key={`${lineIdx}-${match.index}`}
            className="px-1.5 py-0.5 rounded bg-[#111214] border border-[#2f3137] text-[#d6b88d] text-[13.5px] font-mono"
          >
            {tok.slice(1, -1)}
          </code>
        );
      } else if (/^\[\d+\]$/.test(tok)) {
        const num = Number(tok.slice(1, -1));
        const cit = citations?.[num - 1];
        if (cit) {
          parts.push(
            <CitationChip
              key={`${lineIdx}-${match.index}`}
              number={num}
              citation={cit}
              onOpenSource={onOpenSource}
            />
          );
        } else {
          parts.push(tok);
        }
      }
      last = tokenRe.lastIndex;
    }
    if (last < line.length) parts.push(line.slice(last));

    return (
      <React.Fragment key={lineIdx}>
        {parts}
        {lineIdx < lines.length - 1 && <br />}
      </React.Fragment>
    );
  });
}

export function AssistantMessage({
  answer,
  citations = [],
  isPending = false,
  isStreaming = false,
  onOpenSource,
  onShowOnMap,
  onQuizCluster,
  onCopySuccess,
}) {
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);

  const primaryCit = citations[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(answer || "");
      setCopied(true);
      onCopySuccess?.("Answer copied");
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="group flex items-start gap-3.5 anim-rise">
      {/* Small sand circle with italic 's' mark */}
      <div
        aria-hidden="true"
        className="w-7 h-7 mt-1 rounded-full bg-[#d6b88d] text-[#161719] font-semibold flex items-center justify-center font-heading italic text-[14px] shrink-0 shadow-warm"
      >
        s
      </div>

      <div className="flex-1 min-w-0">
        {isPending ? (
          <div
            aria-label="Thinking"
            className="flex items-center gap-1.5 py-2.5"
          >
            <span className="anim-dot w-2 h-2 rounded-full bg-[#d6b88d]" />
            <span
              className="anim-dot w-2 h-2 rounded-full bg-[#d6b88d]"
              style={{ animationDelay: "140ms" }}
            />
            <span
              className="anim-dot w-2 h-2 rounded-full bg-[#d6b88d]"
              style={{ animationDelay: "280ms" }}
            />
          </div>
        ) : (
          <div className="text-[15.5px] leading-[1.72] text-[#f2ece1] break-words">
            {renderFormattedText(answer, citations, onOpenSource)}
            {isStreaming && (
              <span
                aria-hidden="true"
                className="anim-caret inline-block w-[2px] h-[18px] bg-[#d6b88d] align-middle ml-1"
              />
            )}
          </div>
        )}

        {/* Source pills under each answer */}
        {!isPending && citations.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 mt-3">
            {citations.map((cit, idx) => (
              <button
                key={cit.chunk_id || idx}
                type="button"
                onClick={() => onOpenSource?.(cit)}
                className="min-h-[34px] pl-1.5 pr-3 py-1 rounded-full bg-[#1f2024] border border-[#2f3137] hover:border-[#d6b88d] text-[12px] text-[#bdb4a4] hover:text-[#f2ece1] hover:-translate-y-0.5 active:scale-[0.97] flex items-center gap-1.5 transition-all duration-200 cursor-pointer"
              >
                <span className="w-5 h-5 rounded-full bg-[#2e2820] text-[#d6b88d] text-[11px] font-semibold flex items-center justify-center">
                  {idx + 1}
                </span>
                <span className="truncate max-w-[180px] font-medium">
                  {cit.source_file}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Hover action row + follow-up chips after streaming ends */}
        {!isPending && !isStreaming && answer && (
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1 opacity-100 min-[820px]:opacity-0 min-[820px]:group-hover:opacity-100 min-[820px]:group-focus-within:opacity-100 transition-opacity duration-200">
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy answer"
                title="Copy"
                className="min-h-[36px] min-w-[36px] px-2.5 rounded-full text-[12px] text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1] active:scale-[0.95] flex items-center gap-1 transition-all duration-200 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#6fa388]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>

              <button
                type="button"
                onClick={() => setLiked((v) => !v)}
                aria-label="Helpful answer"
                aria-pressed={liked}
                title="Thumbs up"
                className={`min-h-[36px] min-w-[36px] px-2.5 rounded-full text-[12px] active:scale-[0.95] flex items-center gap-1 transition-all duration-200 cursor-pointer ${
                  liked
                    ? "bg-[#1c2a23] text-[#6fa388] border border-[#6fa388]/30"
                    : "text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1]"
                }`}
              >
                <ThumbsUp className="w-3.5 h-3.5" />
              </button>

              {primaryCit && (
                <button
                  type="button"
                  onClick={() => onShowOnMap?.(primaryCit)}
                  aria-label="Open source in Study Guide"
                  title="Open in Guide"
                  className="min-h-[36px] px-2.5 rounded-full text-[12px] text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1] active:scale-[0.95] flex items-center gap-1 transition-all duration-200 cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Open in Guide</span>
                </button>
              )}
            </div>

            {primaryCit && (
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => onShowOnMap?.(primaryCit)}
                  className="min-h-[34px] px-3 py-1 rounded-full bg-[#27292f] hover:bg-[#2f3137] border border-[#2f3137] text-[12px] font-medium text-[#f2ece1] active:scale-[0.96] transition-all duration-200 cursor-pointer"
                >
                  Open in Guide
                </button>
                <button
                  type="button"
                  onClick={() => onQuizCluster?.(primaryCit.topic_cluster)}
                  className="min-h-[34px] px-3 py-1 rounded-full bg-[#2e2820] hover:bg-[#d6b88d]/20 border border-[#d6b88d]/30 text-[12px] font-medium text-[#d6b88d] active:scale-[0.96] transition-all duration-200 cursor-pointer"
                >
                  Quiz me on this
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
