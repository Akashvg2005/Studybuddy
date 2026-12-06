import React from "react";

export function EmptyState({
  icon,
  title,
  description,
  ctaLabel,
  onCta,
  secondaryLabel,
  onSecondary,
}) {
  return (
    <div className="anim-rise card-3d-hover bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-7 max-w-md w-full text-center shadow-warm">
      {icon && (
        <div className="w-11 h-11 mx-auto mb-3.5 rounded-full bg-[#2e2820] border border-[#d6b88d]/30 text-[#d6b88d] flex items-center justify-center">
          {icon}
        </div>
      )}
      <h2 className="font-heading text-[21px] font-semibold text-[#f2ece1] leading-snug mb-2">
        {title}
      </h2>
      <p className="text-[14px] text-[#bdb4a4] leading-relaxed mb-5">{description}</p>
      <div className="flex items-center justify-center gap-2.5 flex-wrap">
        {ctaLabel && onCta && (
          <button
            type="button"
            onClick={onCta}
            className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold hover:bg-[#e3c9a2] active:scale-[0.97] transition-all cursor-pointer"
          >
            {ctaLabel}
          </button>
        )}
        {secondaryLabel && onSecondary && (
          <button
            type="button"
            onClick={onSecondary}
            className="min-h-[44px] px-4 py-2.5 rounded-full bg-[#111214] border border-[#2f3137] text-[#f2ece1] text-[13.5px] font-medium hover:border-[#d6b88d] transition-colors cursor-pointer"
          >
            {secondaryLabel}
          </button>
        )}
      </div>
    </div>
  );
}
