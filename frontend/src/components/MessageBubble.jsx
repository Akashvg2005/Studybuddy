import React from "react";

export function MessageBubble({ text }) {
  return (
    <div className="flex justify-end anim-rise">
      <div className="max-w-[78%] rounded-[22px] bg-[#27292f] border border-[#2f3137] text-[#f2ece1] px-5 py-3.5 text-[14.5px] leading-relaxed whitespace-pre-wrap break-words shadow-warm">
        {text}
      </div>
    </div>
  );
}
