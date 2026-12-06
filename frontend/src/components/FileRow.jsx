import React from "react";
import { Trash2 } from "lucide-react";

const BADGE_STYLE = {
  pdf: "bg-[#2e2820] text-[#d6b88d]",
  md: "bg-[#1c2a23] text-[#6fa388]",
  txt: "bg-[#2e271b] text-[#d9a84e]",
};

function formatLastStudied(iso) {
  if (!iso) return "Not studied yet";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Not studied yet";
  return `Studied ${d.toLocaleDateString(undefined, { month: "short", day: "numeric" })}`;
}

export function FileRow({ doc, scorePct, isHighlighted, onDelete }) {
  const ext = (doc.file_type || "txt").toLowerCase();
  const badgeClass = BADGE_STYLE[ext] || "bg-[#27292f] text-[#bdb4a4]";

  let scoreBadge = { text: "Unquizzed", cls: "text-[#878073] bg-[#111214]" };
  if (typeof scorePct === "number") {
    if (scorePct >= 75) {
      scoreBadge = { text: `${Math.round(scorePct)}%`, cls: "text-[#6fa388] bg-[#1c2a23]" };
    } else if (scorePct >= 45) {
      scoreBadge = { text: `${Math.round(scorePct)}%`, cls: "text-[#d9a84e] bg-[#2e271b]" };
    } else {
      scoreBadge = { text: `${Math.round(scorePct)}%`, cls: "text-[#d47459] bg-[#301f1b]" };
    }
  }

  return (
    <div
      className={`rounded-[16px] border px-3.5 py-3 flex items-center justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5 ${
        isHighlighted
          ? "border-[#d6b88d] bg-[#2e2820]"
          : "border-[#2f3137] bg-[#161719]/60 hover:border-[#d6b88d]/60 hover:bg-[#27292f]/60"
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <span
          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wide shrink-0 ${badgeClass}`}
        >
          {ext}
        </span>
        <div className="min-w-0">
          <div className="text-[13.5px] font-medium text-[#f2ece1] truncate">
            {doc.filename}
          </div>
          <div className="text-[12px] text-[#878073]">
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
          className="min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#878073] hover:bg-[#301f1b] hover:text-[#d47459] active:scale-[0.94] transition-all duration-200 cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
