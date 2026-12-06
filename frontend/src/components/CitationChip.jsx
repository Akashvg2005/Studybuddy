import React from "react";

export function CitationChip({ number, citation, onOpenSource }) {
  return (
    <button
      type="button"
      onClick={() => onOpenSource?.(citation)}
      title={
        citation
          ? `Open ${citation.source_file} (p.${citation.page ?? 1}) in Library`
          : `Source ${number}`
      }
      aria-label={`Open source ${number} in Library`}
      className="inline-flex items-center justify-center w-[22px] h-[22px] mx-0.5 align-baseline rounded-full bg-[#f6e3d9] text-[#c4552b] text-[11px] font-semibold hover:bg-[#c4552b] hover:text-[#fffdf8] transition-colors cursor-pointer"
    >
      {number}
    </button>
  );
}
