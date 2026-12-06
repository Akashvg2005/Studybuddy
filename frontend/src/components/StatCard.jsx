import React from "react";

export function StatCard({ label, value, hint, staggerMs = 0 }) {
  return (
    <div
      style={{ "--stagger": `${staggerMs}ms` }}
      className="anim-rise card-3d-hover bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-5 shadow-warm hover:border-[#d6b88d]/45"
    >
      <div className="text-[12.5px] font-medium text-[#bdb4a4]">{label}</div>
      <div className="font-heading text-[32px] font-semibold text-[#f2ece1] leading-tight mt-1">
        {value}
      </div>
      {hint && <div className="text-[12px] text-[#878073] mt-1">{hint}</div>}
    </div>
  );
}
