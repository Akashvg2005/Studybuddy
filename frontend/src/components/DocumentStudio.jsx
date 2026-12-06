import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Compass,
  GitBranch,
  Layers,
  MessageCircle,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import { getClusterColor } from "../theme";
import { EmptyState } from "./EmptyState";
import { Roadmap3D } from "./Roadmap3D";
import { Skeleton, SmoothLoader } from "./Skeleton";

function renderHighlightedPassage(text, highlights = [], selectedSentence, onSelectHighlight) {
  if (!text) return null;
  if (!highlights || highlights.length === 0) {
    return <span>{text}</span>;
  }

  // Locate non-overlapping verbatim matches inside passage_text
  const matches = [];
  const lowerText = text.toLowerCase();
  for (const h of highlights) {
    const sent = (h.sentence || "").trim();
    if (!sent) continue;
    const idx = lowerText.indexOf(sent.toLowerCase());
    if (idx >= 0) {
      matches.push({ start: idx, end: idx + sent.length, highlight: h });
    }
  }
  matches.sort((a, b) => a.start - b.start);

  const filtered = [];
  let cursor = 0;
  for (const m of matches) {
    if (m.start >= cursor) {
      filtered.push(m);
      cursor = m.end;
    }
  }

  if (filtered.length === 0) {
    return <span>{text}</span>;
  }

  const nodes = [];
  let pos = 0;
  filtered.forEach((m, i) => {
    if (m.start > pos) {
      nodes.push(<React.Fragment key={`t-${i}`}>{text.slice(pos, m.start)}</React.Fragment>);
    }
    const tone = m.highlight.tone || "sand";
    const isSelected = selectedSentence === m.highlight.sentence;
    const toneClass =
      tone === "sage"
        ? "border-[#6fa388] bg-[#1c2a23]/75 hover:bg-[#1c2a23]"
        : tone === "gold"
          ? "border-[#d9a84e] bg-[#2e271b]/75 hover:bg-[#2e271b]"
          : "border-[#d6b88d] bg-[#2e2820]/75 hover:bg-[#2e2820]";

    nodes.push(
      <button
        key={`h-${i}`}
        type="button"
        onClick={() => onSelectHighlight(m.highlight)}
        title="Click to see why this idea matters"
        className={`inline text-left border-b-2 px-1 py-0.5 rounded-[4px] transition-colors cursor-pointer ${toneClass} ${
          isSelected ? "ring-1 ring-[#d6b88d]" : ""
        }`}
      >
        {text.slice(m.start, m.end)}
      </button>
    );
    pos = m.end;
  });
  if (pos < text.length) {
    nodes.push(<React.Fragment key="t-end">{text.slice(pos)}</React.Fragment>);
  }
  return nodes;
}

export function DocumentStudio({
  documents = [],
  selectedDocId,
  onSelectDoc,
  illustrations,
  loading,
  error,
  searchQuery = "",
  onRetry,
  onRefreshIllustrations,
  onOpenUpload,
  onAskAbout,
  onDraftCardsFromDoc,
}) {
  const [subTab, setSubTab] = useState("roadmap"); // 'roadmap' | 'outline' | 'diagrams'
  const [collapsedIds, setCollapsedIds] = useState(() => new Set());
  const [activeSectionId, setActiveSectionId] = useState(null);
  const [activeHighlight, setActiveHighlight] = useState(null);
  const sectionRefs = useRef(new Map());

  const outline = illustrations?.outline || [];
  const diagrams = illustrations?.diagrams || [];

  useEffect(() => {
    setActiveSectionId(outline[0]?.id || null);
    setActiveHighlight(null);
    setCollapsedIds(new Set());
  }, [selectedDocId, outline.length]);

  const filteredOutline = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return outline;
    return outline.filter((sec) =>
      `${sec.title} ${sec.summary} ${(sec.key_terms || []).join(" ")} ${sec.passage_text}`
        .toLowerCase()
        .includes(q)
    );
  }, [outline, searchQuery]);

  const filteredDiagrams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return diagrams;
    return diagrams.filter((d) => JSON.stringify(d).toLowerCase().includes(q));
  }, [diagrams, searchQuery]);

  const toggleCollapse = (id) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const jumpToSection = (sec) => {
    setActiveSectionId(sec.id);
    const el = sectionRefs.current.get(sec.id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (documents.length === 0) {
    return (
      <div className="h-full p-6 flex items-center justify-center">
        <EmptyState
          icon={<BookOpen className="w-5 h-5" />}
          title="Upload a note to generate your Study Guide"
          description="StudyBuddy turns uploaded PDFs, Markdown, and text notes into collapsible outlines with key-idea highlights and visual diagrams."
          ctaLabel="Upload notes"
          onCta={onOpenUpload}
        />
      </div>
    );
  }

  const activeDoc = documents.find((d) => d.id === selectedDocId) || documents[0];

  return (
    <div className="min-h-full p-4 sm:p-6 max-w-[1160px] mx-auto space-y-5 pb-24 min-[820px]:pb-8">
      {/* Document selector & mode bar */}
      <div className="anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-3.5 sm:p-4 shadow-warm flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 max-w-full">
            {documents.map((doc) => {
              const selected = doc.id === activeDoc?.id;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => onSelectDoc(doc.id)}
                  className={`shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-full border text-[12.5px] font-medium transition-all duration-200 cursor-pointer ${
                    selected
                      ? "bg-[#d6b88d] border-[#d6b88d] text-[#161719] font-semibold"
                      : "bg-[#111214] border-[#2f3137] text-[#bdb4a4] hover:border-[#d6b88d] hover:text-[#f2ece1]"
                  }`}
                >
                  {doc.filename}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div
              role="tablist"
              aria-label="Document illustration mode"
              className="inline-flex items-center p-1 rounded-full bg-[#111214] border border-[#2f3137]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={subTab === "roadmap"}
                onClick={() => setSubTab("roadmap")}
                className={`min-h-[36px] px-3 rounded-full text-[12px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                  subTab === "roadmap"
                    ? "bg-[#d6b88d] text-[#161719] font-semibold"
                    : "text-[#bdb4a4] hover:text-[#f2ece1]"
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>3D Roadmap</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={subTab === "outline"}
                onClick={() => setSubTab("outline")}
                className={`min-h-[36px] px-3 rounded-full text-[12px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                  subTab === "outline"
                    ? "bg-[#d6b88d] text-[#161719] font-semibold"
                    : "text-[#bdb4a4] hover:text-[#f2ece1]"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Outline</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={subTab === "diagrams"}
                onClick={() => setSubTab("diagrams")}
                className={`min-h-[36px] px-3 rounded-full text-[12px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                  subTab === "diagrams"
                    ? "bg-[#d6b88d] text-[#161719] font-semibold"
                    : "text-[#bdb4a4] hover:text-[#f2ece1]"
                }`}
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>Diagrams</span>
              </button>
            </div>

            {activeDoc && (
              <>
                <button
                  type="button"
                  onClick={() => onDraftCardsFromDoc?.(activeDoc.id)}
                  className="min-h-[38px] px-3 rounded-full bg-[#2e2820] border border-[#d6b88d]/35 text-[12px] font-medium text-[#d6b88d] hover:bg-[#d6b88d] hover:text-[#161719] flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Make cards</span>
                </button>
                <button
                  type="button"
                  onClick={() => onRefreshIllustrations?.(activeDoc.id)}
                  aria-label="Regenerate study guide"
                  title="Regenerate outline and diagrams"
                  className="min-h-[38px] min-w-[38px] rounded-full bg-[#111214] border border-[#2f3137] text-[#bdb4a4] hover:border-[#d6b88d] hover:text-[#f2ece1] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-6 space-y-5">
          <SmoothLoader size="md" label={`Illustrating ${activeDoc?.filename || "notes"}...`} />
          <div className="grid grid-cols-1 min-[820px]:grid-cols-[300px_1fr] gap-5">
            <Skeleton count={4} className="h-14" />
            <Skeleton count={3} className="h-32" />
          </div>
        </div>
      ) : error ? (
        <div className="py-12 flex justify-center">
          <EmptyState
            icon={<BookOpen className="w-5 h-5" />}
            title="Could not build document guide"
            description={error}
            ctaLabel="Retry"
            onCta={onRetry}
          />
        </div>
      ) : subTab === "roadmap" ? (
        <Roadmap3D
          sections={filteredOutline}
          docFilename={activeDoc?.filename || ""}
          onOpenSectionInOutline={(sec) => {
            setSubTab("outline");
            setTimeout(() => jumpToSection(sec), 80);
          }}
          onAskAbout={onAskAbout}
          onMakeCards={() => activeDoc && onDraftCardsFromDoc?.(activeDoc.id)}
        />
      ) : subTab === "outline" ? (
        <div className="grid grid-cols-1 min-[820px]:grid-cols-[320px_1fr] gap-5 items-start">
          {/* Collapsible Outline Tree */}
          <aside
            aria-label="Collapsible document outline"
            className="anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-4 shadow-warm space-y-2.5 min-[820px]:sticky min-[820px]:top-4"
          >
            <div className="flex items-center justify-between px-1 pb-1">
              <h2 className="font-heading text-[17px] font-semibold text-[#f2ece1]">
                Outline
              </h2>
              <span className="text-[12px] text-[#878073]">
                {filteredOutline.length} {filteredOutline.length === 1 ? "section" : "sections"}
              </span>
            </div>

            {filteredOutline.length === 0 ? (
              <p className="text-[13px] text-[#878073] px-1 py-4">
                No matching sections found.
              </p>
            ) : (
              <div className="space-y-2">
                {filteredOutline.map((sec) => {
                  const isCollapsed = collapsedIds.has(sec.id);
                  const isActive = activeSectionId === sec.id;
                  const color = getClusterColor(sec.cluster_id);
                  return (
                    <div
                      key={sec.id}
                      className={`rounded-[16px] border transition-colors ${
                        isActive
                          ? "border-[#d6b88d] bg-[#2e2820]/70"
                          : "border-[#2f3137] bg-[#161719]/60"
                      }`}
                    >
                      <div className="flex items-center gap-1 p-2">
                        <button
                          type="button"
                          onClick={() => toggleCollapse(sec.id)}
                          aria-label={isCollapsed ? `Expand ${sec.title}` : `Collapse ${sec.title}`}
                          aria-expanded={!isCollapsed}
                          className="min-h-[34px] min-w-[34px] rounded-full flex items-center justify-center text-[#bdb4a4] hover:text-[#f2ece1] hover:bg-[#27292f] cursor-pointer shrink-0"
                        >
                          {isCollapsed ? (
                            <ChevronRight className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => jumpToSection(sec)}
                          className="flex-1 min-w-0 text-left py-1 pr-1 cursor-pointer"
                        >
                          <div className="flex items-center gap-1.5">
                            <span
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: color }}
                              aria-hidden="true"
                            />
                            <span className="text-[13px] font-semibold text-[#f2ece1] truncate">
                              {sec.title}
                            </span>
                          </div>
                          <div className="text-[11px] text-[#878073] pl-3.5">
                            Page {sec.page ?? 1}
                          </div>
                        </button>
                      </div>

                      {!isCollapsed && (
                        <div className="px-3.5 pb-3 pt-0.5 space-y-2 border-t border-[#2f3137]/60">
                          {sec.summary && (
                            <p className="text-[12px] text-[#bdb4a4] leading-snug pt-2">
                              {sec.summary}
                            </p>
                          )}
                          {(sec.key_terms || []).length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {sec.key_terms.map((term) => (
                                <span
                                  key={term}
                                  className="px-2 py-0.5 rounded-full bg-[#111214] border border-[#2f3137] text-[11px] text-[#d6b88d]"
                                >
                                  {term}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </aside>

          {/* Passage Reading Pane with Key-Idea Highlights */}
          <div className="space-y-4">
            <div className="bg-[#1f2024] border border-[#2f3137] rounded-[18px] px-4 py-3 flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[12.5px] text-[#bdb4a4]">
                Click any <span className="border-b-2 border-[#d6b88d] text-[#f2ece1] px-1">highlighted sentence</span> to see why it matters.
              </span>
              {activeHighlight && (
                <button
                  type="button"
                  onClick={() => setActiveHighlight(null)}
                  className="text-[12px] text-[#d6b88d] hover:underline cursor-pointer"
                >
                  Clear selection
                </button>
              )}
            </div>

            {filteredOutline.map((sec, idx) => {
              const color = getClusterColor(sec.cluster_id);
              const isSelected = activeSectionId === sec.id;
              const matchedHighlight =
                activeHighlight &&
                (sec.highlights || []).some((h) => h.sentence === activeHighlight.sentence)
                  ? activeHighlight
                  : null;

              return (
                <article
                  key={sec.id}
                  ref={(el) => {
                    if (el) sectionRefs.current.set(sec.id, el);
                  }}
                  style={{ "--stagger": `${Math.min(idx, 6) * 50}ms` }}
                  className={`anim-rise bg-[#1f2024] border rounded-[22px] p-5 shadow-warm space-y-3 transition-colors ${
                    isSelected ? "border-[#d6b88d]" : "border-[#2f3137]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: color }}
                          aria-hidden="true"
                        />
                        <span className="text-[11.5px] font-medium text-[#d6b88d]">
                          {sec.cluster_label} · Page {sec.page ?? 1}
                        </span>
                      </div>
                      <h3 className="font-heading text-[20px] font-semibold text-[#f2ece1]">
                        {sec.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onAskAbout?.(
                          `Explain "${sec.title}" from ${activeDoc?.filename || "my notes"}: ${sec.summary || sec.passage_text.slice(0, 160)}`
                        )
                      }
                      className="shrink-0 min-h-[36px] px-3 rounded-full bg-[#111214] border border-[#2f3137] hover:border-[#d6b88d] text-[12px] font-medium text-[#f2ece1] flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#d6b88d]" />
                      <span>Ask AI</span>
                    </button>
                  </div>

                  <div className="text-[14.5px] leading-[1.75] text-[#f2ece1]/90 whitespace-pre-wrap">
                    {renderHighlightedPassage(
                      sec.passage_text,
                      sec.highlights,
                      activeHighlight?.sentence,
                      (h) => setActiveHighlight(h)
                    )}
                  </div>

                  {matchedHighlight && (
                    <div className="anim-rise rounded-[16px] bg-[#2e2820] border border-[#d6b88d]/45 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <div className="text-[11.5px] font-semibold uppercase tracking-wide text-[#d6b88d]">
                          Why this matters
                        </div>
                        <p className="text-[13px] text-[#f2ece1] leading-snug">
                          {matchedHighlight.reason}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onAskAbout?.(
                            `Explain why this key idea matters: "${matchedHighlight.sentence}"`
                          )
                        }
                        className="shrink-0 min-h-[38px] px-3.5 rounded-full bg-[#d6b88d] text-[#161719] text-[12px] font-semibold hover:bg-[#e5cba4] cursor-pointer"
                      >
                        Dive deeper in Ask
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        /* Diagrams & Comparison Tables View */
        <div className="space-y-5">
          {filteredDiagrams.length === 0 ? (
            <div className="bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-8 text-center">
              <p className="text-[14px] text-[#bdb4a4]">
                No flowcharts or comparison tables extracted yet. Try regenerating the guide above.
              </p>
            </div>
          ) : (
            filteredDiagrams.map((diag, dIdx) => (
              <section
                key={diag.id || dIdx}
                style={{ "--stagger": `${dIdx * 60}ms` }}
                className="anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-5 sm:p-6 shadow-warm space-y-4"
              >
                <div>
                  <div className="text-[11.5px] font-semibold uppercase tracking-wide text-[#d6b88d] mb-1">
                    {diag.type === "flowchart" ? "Process Flowchart" : "Comparison Table"}
                  </div>
                  <h2 className="font-heading text-[21px] font-semibold text-[#f2ece1]">
                    {diag.title}
                  </h2>
                  {diag.subtitle && (
                    <p className="text-[13px] text-[#bdb4a4] mt-0.5">{diag.subtitle}</p>
                  )}
                </div>

                {diag.type === "flowchart" ? (
                  <div className="flex flex-col lg:flex-row lg:items-stretch gap-2.5 overflow-x-auto pb-1">
                    {(diag.steps || []).map((step, sIdx) => (
                      <React.Fragment key={step.id || sIdx}>
                        <div className="card-3d-hover flex-1 min-w-[180px] rounded-[16px] bg-[#161719] border border-[#2f3137] p-4 flex flex-col justify-between gap-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="w-6 h-6 rounded-full bg-[#d6b88d] text-[#161719] text-[12px] font-bold flex items-center justify-center shrink-0">
                              {sIdx + 1}
                            </span>
                            <span className="text-[11px] text-[#878073]">
                              p.{step.page ?? 1}
                            </span>
                          </div>
                          <div>
                            <div className="text-[14px] font-semibold text-[#f2ece1] mb-1">
                              {step.label}
                            </div>
                            {step.detail && (
                              <p className="text-[12.5px] text-[#bdb4a4] leading-snug">
                                {step.detail}
                              </p>
                            )}
                          </div>
                        </div>

                        {sIdx < diag.steps.length - 1 && (
                          <div
                            aria-hidden="true"
                            className="flex items-center justify-center text-[#d6b88d] py-0.5 lg:px-0.5 shrink-0"
                          >
                            <ArrowDown className="w-4 h-4 lg:hidden" />
                            <ArrowRight className="w-4 h-4 hidden lg:block" />
                          </div>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-[16px] border border-[#2f3137]">
                    <table className="w-full text-left border-collapse text-[13.5px]">
                      <thead>
                        <tr className="bg-[#111214] border-b border-[#2f3137]">
                          {(diag.columns || []).map((col, cIdx) => (
                            <th
                              key={cIdx}
                              className="px-4 py-3 font-semibold text-[#d6b88d] whitespace-nowrap"
                            >
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {(diag.rows || []).map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className={`border-b border-[#2f3137] last:border-b-0 ${
                              rIdx % 2 === 0 ? "bg-[#161719]/50" : "bg-[#1f2024]"
                            }`}
                          >
                            {row.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className={`px-4 py-3 align-top leading-relaxed ${
                                  cellIdx === 0
                                    ? "font-medium text-[#f2ece1]"
                                    : "text-[#bdb4a4]"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))
          )}
        </div>
      )}
    </div>
  );
}
