import React, { useEffect, useRef } from "react";
import { Plus, Search, X } from "lucide-react";

const PAGE_META = {
  guide: {
    title: "Study Guide",
    subtitle: "Collapsible outline, key-idea highlights, and diagrams from your notes",
  },
  cards: {
    title: "Flashcards",
    subtitle: "Spaced-repetition study deck that adapts to what you recall or miss",
  },
  ask: {
    title: "Study Tutor",
    subtitle: "RAG-powered answers grounded in your notes with inline citations",
  },
  quiz: {
    title: "Practice Quiz",
    subtitle: "Targeted 5-question checks prioritizing your weakest topics",
  },
  library: {
    title: "Notes Library",
    subtitle: "Upload PDFs, Markdown, or text files and track study progress",
  },
};

export function TopBar({
  activeTab,
  searchQuery,
  onSearchChange,
  onOpenUpload,
}) {
  const inputRef = useRef(null);
  const meta = PAGE_META[activeTab] || PAGE_META.guide;

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <header
      className="anim-rise shrink-0 bg-[#1f2024] border-b border-[#2f3137] px-4 py-3 min-[820px]:px-7 min-[820px]:py-3.5 flex items-center justify-between gap-4"
      style={{ "--stagger": "60ms" }}
    >
      <div key={activeTab} className="anim-title min-w-0">
        <h1 className="font-heading text-[21px] min-[820px]:text-[24px] font-semibold tracking-tight text-[#f2ece1] leading-tight truncate">
          {meta.title}
        </h1>
        <p className="text-[12.5px] text-[#bdb4a4] truncate hidden sm:block">
          {meta.subtitle}
        </p>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <div className="hidden min-[820px]:flex items-center gap-2 bg-[#111214] border border-[#2f3137] rounded-full px-3.5 min-h-[44px] w-[260px] lg:w-[300px] focus-within:border-[#d6b88d] transition-colors">
          <Search className="w-4 h-4 text-[#878073] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search concepts or notes..."
            aria-label="Search concepts or notes"
            className="w-full bg-transparent text-[13.5px] text-[#f2ece1] placeholder-[#878073] focus:outline-none"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="text-[#878073] hover:text-[#f2ece1] p-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <kbd className="text-[11px] font-medium text-[#bdb4a4] bg-[#1f2024] border border-[#2f3137] rounded-full px-2 py-0.5 shrink-0">
              ⌘K
            </kbd>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenUpload}
          style={{ transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)" }}
          className="min-h-[44px] px-4 py-2 rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold flex items-center gap-1.5 shadow-warm hover:bg-[#e3c9a2] hover:-translate-y-[1px] active:scale-[0.97] transition-all duration-250 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Upload notes</span>
        </button>
      </div>
    </header>
  );
}
