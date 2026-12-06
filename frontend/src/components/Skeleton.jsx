import React from "react";

export function Skeleton({ className = "", count = 1 }) {
  if (count > 1) {
    return (
      <div className="space-y-3" aria-busy="true" aria-label="Loading">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className={`animate-pulse rounded-[16px] bg-[#efeae0] ${className}`}
          />
        ))}
      </div>
    );
  }
  return (
    <div
      aria-busy="true"
      aria-label="Loading"
      className={`animate-pulse rounded-[16px] bg-[#efeae0] ${className}`}
    />
  );
}
