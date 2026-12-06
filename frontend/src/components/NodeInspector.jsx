import React, { useEffect } from "react";
import { CheckSquare, ChevronLeft, ChevronRight, MessageCircle, X } from "lucide-react";
import { getClusterColor } from "../theme";
import { Skeleton, SmoothLoader } from "./Skeleton";

export function NodeInspector({
  node,
  detail,
  loading,
  clusterChunkCount,
  nodePositionLabel,
  onPrevNode,
  onNextNode,
  onClose,
  onAskAbout,
  onQuizMe,
}) {
  useEffect(() => {
    if (!node) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [node, onClose]);

  if (!node) return null;

  const color = getClusterColor(node.cluster_id);
  const title = node.source_file || "Study Note";
  const summary = detail?.text || node.text || node.preview || "";

  return (
    <aside
      aria-label="Concept inspector"
      className="anim-rise fixed z-30 bottom-[78px] inset-x-3 min-[820px]:absolute min-[820px]:bottom-auto min-[820px]:inset-x-auto min-[820px]:top-4 min-[820px]:right-4 min-[820px]:w-[320px] bg-[#1f2024] border border-[#2f3137] rounded-[22px] shadow-warm-lg p-5 max-h-[60vh] min-[820px]:max-h-[calc(100%-96px)] flex flex-col gap-3.5"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 mb-1">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: color }}
              aria-hidden="true"
            />
            <span className="text-[11.5px] font-medium text-[#d6b88d] truncate">
              {node.cluster_label}
            </span>
          </div>
          <h2 className="font-heading text-[18px] font-semibold text-[#f2ece1] leading-snug break-words">
            {title}
          </h2>
          <p className="text-[12px] text-[#878073] mt-0.5">
            Page {node.page ?? 1} · Part {(node.chunk_index ?? 0) + 1} · {clusterChunkCount}{" "}
            {clusterChunkCount === 1 ? "note" : "notes"} in topic
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inspector"
          className="min-h-[44px] min-w-[44px] -mt-2 -mr-2 rounded-full flex items-center justify-center text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1] active:scale-[0.94] transition-all duration-200 cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Passage summary */}
      <div className="flex-1 min-h-0 overflow-y-auto pr-1 rounded-[14px] bg-[#111214]/70 border border-[#2f3137] p-3">
        {loading ? (
          <div className="space-y-3 py-1">
            <SmoothLoader size="sm" label="Reading note excerpt..." />
            <Skeleton count={3} className="h-4" />
          </div>
        ) : (
          <p className="text-[13.5px] text-[#f2ece1]/90 leading-relaxed whitespace-pre-wrap">
            {summary}
          </p>
        )}
      </div>

      {/* Prev / Next stepper for effortless browsing */}
      {(onPrevNode || onNextNode) && (
        <div className="flex items-center justify-between gap-2 text-[12px] text-[#878073]">
          <button
            type="button"
            onClick={onPrevNode}
            aria-label="Previous note"
            className="min-h-[36px] px-2.5 rounded-full bg-[#111214] border border-[#2f3137] text-[#bdb4a4] hover:border-[#d6b88d] hover:text-[#f2ece1] flex items-center gap-1 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>
          {nodePositionLabel && <span>{nodePositionLabel}</span>}
          <button
            type="button"
            onClick={onNextNode}
            aria-label="Next note"
            className="min-h-[36px] px-2.5 rounded-full bg-[#111214] border border-[#2f3137] text-[#bdb4a4] hover:border-[#d6b88d] hover:text-[#f2ece1] flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 pt-0.5">
        <button
          type="button"
          onClick={() => onAskAbout(node, summary)}
          className="flex-1 min-h-[44px] px-3.5 py-2 rounded-full bg-[#d6b88d] text-[#161719] text-[12.5px] font-semibold flex items-center justify-center gap-1.5 hover:bg-[#e5cba4] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Ask AI</span>
        </button>
        <button
          type="button"
          onClick={() => onQuizMe(node.cluster_id)}
          className="flex-1 min-h-[44px] px-3.5 py-2 rounded-full bg-[#2e2820] border border-[#d6b88d]/30 text-[#d6b88d] text-[12.5px] font-medium flex items-center justify-center gap-1.5 hover:bg-[#d6b88d]/20 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer"
        >
          <CheckSquare className="w-3.5 h-3.5" />
          <span>Quiz topic</span>
        </button>
      </div>
    </aside>
  );
}
