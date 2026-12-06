import React from "react";

export function StatCard({ label, value, hint, staggerMs = 0 }) {
  return (
    <div
      style={{ "--stagger": `${staggerMs}ms` }}
      className="anim-rise bg-[#fffdf8] border border-[#e4ddcf] rounded-[22px] p-5 shadow-warm"
    >
      <div className="text-[12.5px] font-medium text-[#5c564b]">{label}</div>
      <div className="font-heading text-[32px] font-semibold text-[#201d18] leading-tight mt-1">
        {value}
      </div>
      {hint && <div className="text-[12px] text-[#8d8577] mt-1">{hint}</div>}
    </div>
  );
}
