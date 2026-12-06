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
      className="inline-flex items-center justify-center w-[22px] h-[22px] mx-0.5 align-baseline rounded-full bg-[#2e2820] border border-[#d6b88d]/30 text-[#d6b88d] text-[11px] font-semibold hover:bg-[#d6b88d] hover:text-[#161719] active:scale-[0.92] transition-all duration-200 cursor-pointer"
    >
      {number}
    </button>
  );
}
