import React from "react";

export function Skeleton({ className = "", count = 1 }) {
  if (count > 1) {
    return (
      <div className="space-y-3" aria-busy="true" aria-label="Loading">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className={`skeleton-shimmer rounded-[16px] border border-[#2f3137]/70 ${className}`}
          />
        ))}
      </div>
    );
  }
  return (
    <div
      aria-busy="true"
      aria-label="Loading"
      className={`skeleton-shimmer rounded-[16px] border border-[#2f3137]/70 ${className}`}
    />
  );
}

export function SmoothLoader({ label = "Loading..." }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-3.5 py-6"
    >
      <div className="relative w-12 h-12 flex items-center justify-center" aria-hidden="true">
        <span className="orbit-ring-cw absolute inset-0 rounded-full border-2 border-transparent border-t-[#d6b88d] border-r-[#d6b88d]/30" />
        <span className="orbit-ring-ccw absolute inset-2 rounded-full border-2 border-transparent border-b-[#f2ece1] border-l-[#f2ece1]/25" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#d6b88d]" />
      </div>
      <span className="text-[12.5px] font-medium text-[#bdb4a4] tracking-wide">
        {label}
      </span>
    </div>
  );
}
