import React from "react";

export function SourceDepthToggle({
  value,
  onChange,
  documentCount = 0,
  uploadLimits = { maxFileSizeMB: 10, maxFilesPerUser: 15 },
}) {
  const options = [3, 5, 8];
  const maxFiles = uploadLimits?.maxFilesPerUser ?? 15;
  const maxMB = uploadLimits?.maxFileSizeMB ?? 10;

  return (
    <div className="flex flex-col items-center gap-1.5 mt-2.5">
      <div className="flex items-center gap-2.5 flex-wrap justify-center">
        <div
          role="radiogroup"
          aria-label="Source retrieval depth"
          className="inline-flex items-center p-1 rounded-full bg-[#111214] border border-[#2f3137]"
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
                className={`min-h-[34px] px-3 rounded-full text-[12px] font-medium active:scale-[0.96] transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-[#d6b88d] text-[#161719] shadow-warm font-semibold"
                    : "text-[#bdb4a4] hover:text-[#f2ece1]"
                }`}
              >
                Top {opt}
              </button>
            );
          })}
        </div>
        <span className="text-[12px] font-medium text-[#bdb4a4] px-2.5 py-1 rounded-full bg-[#1f2024] border border-[#2f3137]">
          Tutor mode
        </span>
      </div>
      <p className="text-[11.5px] text-[#878073] text-center">
        StudyBuddy answers from your notes · {documentCount}/{maxFiles} files · PDF, .md, .txt up to {maxMB} MB
      </p>
    </div>
  );
}
