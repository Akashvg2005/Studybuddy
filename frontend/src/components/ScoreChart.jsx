import React from "react";

function formatMonth(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString(undefined, { month: "short" });
}

export function ScoreChart({ history = [] }) {
  // Always render 8 bars; pad earlier slots cleanly if fewer than 8 attempts exist.
  const recent = history.slice(-8);
  const bars = Array.from({ length: 8 }).map((_, i) => {
    const offset = 8 - recent.length;
    const item = i >= offset ? recent[i - offset] : null;
    return {
      key: item?.id || `empty-${i}`,
      pct: item ? Math.max(8, Math.min(100, Number(item.percentage) || 0)) : 0,
      rawPct: item ? Math.round(Number(item.percentage) || 0) : null,
      label: item ? item.cluster_label : null,
      createdAt: item?.created_at || null,
    };
  });

  const startMonth =
    formatMonth(recent[0]?.created_at) ||
    new Date().toLocaleDateString(undefined, { month: "short" });
  const endMonth =
    formatMonth(recent[recent.length - 1]?.created_at) || startMonth;

  return (
    <div
      className="anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-5 shadow-warm flex flex-col justify-between"
      style={{ "--stagger": "180ms" }}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading text-[18px] font-semibold text-[#f2ece1]">
          Quiz scores
        </h2>
        <span className="text-[12px] text-[#878073]">
          {history.length === 0 ? "No attempts yet" : `Last ${recent.length} quizzes`}
        </span>
      </div>

      {/* 8-bar chart growing up from baseline with 70ms stagger */}
      <div className="h-[190px] flex items-end gap-2.5 pt-4 pb-2 border-b border-[#2f3137]">
        {bars.map((bar, idx) => {
          const isPresent = bar.rawPct !== null;
          const color =
            bar.rawPct >= 75
              ? "#6fa388"
              : bar.rawPct >= 45
                ? "#d9a84e"
                : "#d47459";
          return (
            <div
              key={bar.key}
              className="flex-1 h-full flex flex-col items-center justify-end gap-1.5"
              title={
                isPresent
                  ? `${bar.label}: ${bar.rawPct}%`
                  : "No quiz recorded"
              }
            >
              {isPresent && (
                <span className="text-[10.5px] font-medium text-[#bdb4a4]">
                  {bar.rawPct}%
                </span>
              )}
              <div
                className="anim-bar-y w-full rounded-t-[10px]"
                style={{
                  height: isPresent ? `${bar.pct}%` : "10%",
                  backgroundColor: isPresent ? color : "#111214",
                  border: isPresent ? "none" : "1px solid #2f3137",
                  "--stagger": `${idx * 70}ms`,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Start and end month labels */}
      <div className="flex items-center justify-between pt-2.5 text-[12px] text-[#878073]">
        <span>{startMonth}</span>
        <span>{endMonth}</span>
      </div>
    </div>
  );
}
