import React from "react";

export function Toast({ message, tone = "dark" }) {
  if (!message) return null;
  const isError = tone === "error";
  return (
    <div
      role="status"
      aria-live="polite"
      className={`anim-toast fixed bottom-20 md:bottom-6 left-1/2 z-50 px-5 py-2.5 rounded-full text-[13px] font-medium shadow-warm-lg pointer-events-none ${
        isError
          ? "bg-[#c4552b] text-[#fffdf8]"
          : "bg-[#201d18] text-[#fffdf8]"
      }`}
    >
      {message}
    </div>
  );
}
