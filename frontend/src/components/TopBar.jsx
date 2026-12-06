import React, { useEffect, useRef } from "react";
import { Plus, Search, X } from "lucide-react";

const PAGE_META = {
  map: {
    title: "Knowledge Map",
    subtitle: "Explore connected concepts from your uploaded study notes",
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
  const meta = PAGE_META[activeTab] || PAGE_META.map;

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
      className="anim-rise shrink-0 bg-[#fffdf8] border-b border-[#e4ddcf] px-4 py-3 min-[820px]:px-7 min-[820px]:py-3.5 flex items-center justify-between gap-4"
      style={{ "--stagger": "60ms" }}
    >
      {/* Animated page title on tab switch */}
      <div key={activeTab} className="anim-title min-w-0">
        <h1 className="font-heading text-[21px] min-[820px]:text-[24px] font-semibold tracking-tight text-[#201d18] leading-tight truncate">
          {meta.title}
        </h1>
        <p className="text-[12.5px] text-[#5c564b] truncate hidden sm:block">
          {meta.subtitle}
        </p>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        {/* Pill search field hidden below 820px */}
        <div className="hidden min-[820px]:flex items-center gap-2 bg-[#efeae0] border border-[#e4ddcf] rounded-full px-3.5 min-h-[44px] w-[260px] lg:w-[300px] focus-within:border-[#c4552b] focus-within:bg-[#fffdf8] transition-colors">
          <Search className="w-4 h-4 text-[#8d8577] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search concepts or notes..."
            aria-label="Search concepts or notes"
            className="w-full bg-transparent text-[13.5px] text-[#201d18] placeholder-[#8d8577] focus:outline-none"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="text-[#8d8577] hover:text-[#201d18] p-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <kbd className="text-[11px] font-medium text-[#8d8577] bg-[#fffdf8] border border-[#e4ddcf] rounded-full px-2 py-0.5 shrink-0">
              ⌘K
            </kbd>
          )}
        </div>

        {/* Upload notes pill button */}
        <button
          type="button"
          onClick={onOpenUpload}
          style={{ transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)" }}
          className="min-h-[44px] px-4 py-2 rounded-full bg-[#c4552b] text-[#fffdf8] text-[13.5px] font-medium flex items-center gap-1.5 shadow-warm hover:bg-[#b14821] active:scale-[0.98] transition-all duration-300 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Upload notes</span>
        </button>
      </div>
    </header>
  );
}
