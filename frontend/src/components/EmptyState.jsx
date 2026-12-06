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
    <div className="anim-rise bg-[#fffdf8] border border-[#e4ddcf] rounded-[22px] p-7 max-w-md w-full text-center shadow-warm">
      {icon && (
        <div className="w-11 h-11 mx-auto mb-3.5 rounded-full bg-[#f6e3d9] text-[#c4552b] flex items-center justify-center">
          {icon}
        </div>
      )}
      <h2 className="font-heading text-[21px] font-semibold text-[#201d18] leading-snug mb-2">
        {title}
      </h2>
      <p className="text-[14px] text-[#5c564b] leading-relaxed mb-5">{description}</p>
      <div className="flex items-center justify-center gap-2.5 flex-wrap">
        {ctaLabel && onCta && (
          <button
            type="button"
            onClick={onCta}
            className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#201d18] text-[#fffdf8] text-[13.5px] font-medium hover:bg-[#342f28] transition-colors cursor-pointer"
          >
            {ctaLabel}
          </button>
        )}
        {secondaryLabel && onSecondary && (
          <button
            type="button"
            onClick={onSecondary}
            className="min-h-[44px] px-4 py-2.5 rounded-full bg-[#efeae0] text-[#201d18] text-[13.5px] font-medium hover:bg-[#e4ddcf] transition-colors cursor-pointer"
          >
            {secondaryLabel}
          </button>
        )}
      </div>
    </div>
  );
}
