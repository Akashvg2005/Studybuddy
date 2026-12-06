import React from "react";

export function SourceDepthToggle({ value, onChange }) {
  const options = [3, 5, 8];

  return (
    <div className="flex flex-col items-center gap-1.5 mt-2.5">
      <div className="flex items-center gap-2.5 flex-wrap justify-center">
        <div
          role="radiogroup"
          aria-label="Source retrieval depth"
          className="inline-flex items-center p-1 rounded-full bg-[#efeae0] border border-[#e4ddcf]"
        >
          {options.map((opt) => {
            const active = value === opt;
            return (
              <button
                key={opt}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onChange(opt)}
                className={`min-h-[34px] px-3 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#fffdf8] text-[#201d18] shadow-warm"
                    : "text-[#5c564b] hover:text-[#201d18]"
                }`}
              >
                Top {opt}
              </button>
            );
          })}
        </div>
        <span className="text-[12px] font-medium text-[#5c564b] px-2.5 py-1 rounded-full bg-[#fffdf8] border border-[#e4ddcf]">
          Tutor mode
        </span>
      </div>
      <p className="text-[11.5px] text-[#8d8577]">
        StudyBuddy answers from your notes and cites each source.
      </p>
    </div>
  );
}
