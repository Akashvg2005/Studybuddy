import React from "react";
import { Trash2 } from "lucide-react";

const BADGE_STYLE = {
  pdf: "bg-[#f6e3d9] text-[#c4552b]",
  md: "bg-[#e4efe8] text-[#4f7a62]",
  txt: "bg-[#f8efd8] text-[#9b741b]",
};

function formatLastStudied(iso) {
  if (!iso) return "Not studied yet";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Not studied yet";
  return `Studied ${d.toLocaleDateString(undefined, { month: "short", day: "numeric" })}`;
}

export function FileRow({ doc, scorePct, isHighlighted, onDelete }) {
  const ext = (doc.file_type || "txt").toLowerCase();
  const badgeClass = BADGE_STYLE[ext] || "bg-[#efeae0] text-[#5c564b]";

  let scoreBadge = { text: "Unquizzed", cls: "text-[#8d8577] bg-[#efeae0]" };
  if (typeof scorePct === "number") {
    if (scorePct >= 75) {
      scoreBadge = { text: `${Math.round(scorePct)}%`, cls: "text-[#4f7a62] bg-[#e4efe8]" };
    } else if (scorePct >= 45) {
      scoreBadge = { text: `${Math.round(scorePct)}%`, cls: "text-[#9b741b] bg-[#f8efd8]" };
    } else {
      scoreBadge = { text: `${Math.round(scorePct)}%`, cls: "text-[#c4552b] bg-[#f6e3d9]" };
    }
  }

  return (
    <div
      className={`rounded-[16px] border px-3.5 py-3 flex items-center justify-between gap-3 transition-colors ${
        isHighlighted
          ? "border-[#c4552b] bg-[#f6e3d9]/45"
          : "border-[#e4ddcf] bg-[#fffdf8] hover:border-[#d4cbb9]"
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <span
          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wide shrink-0 ${badgeClass}`}
        >
          {ext}
        </span>
        <div className="min-w-0">
          <div className="text-[13.5px] font-medium text-[#201d18] truncate">
            {doc.filename}
          </div>
          <div className="text-[12px] text-[#8d8577]">
            {doc.num_chunks} {doc.num_chunks === 1 ? "chunk" : "chunks"} ·{" "}
            {formatLastStudied(doc.last_studied_at)}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className={`px-2.5 py-1 rounded-full text-[11.5px] font-medium ${scoreBadge.cls}`}>
          {scoreBadge.text}
        </span>
        <button
          type="button"
          onClick={() => onDelete(doc.id)}
          aria-label={`Remove ${doc.filename}`}
          title="Remove document"
          className="min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#8d8577] hover:bg-[#f6e3d9] hover:text-[#c4552b] transition-colors cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
