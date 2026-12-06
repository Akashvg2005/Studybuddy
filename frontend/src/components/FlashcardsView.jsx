import React, { useEffect, useState } from "react";
import {
  Check,
  Edit3,
  Layers,
  MessageCircle,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
} from "lucide-react";
import { getClusterColor } from "../theme";
import { EmptyState } from "./EmptyState";
import { Skeleton, SmoothLoader } from "./Skeleton";

const RATINGS = [
  { rating: 1, label: "Again", sub: "Forgot", tone: "coral" },
  { rating: 2, label: "Hard", sub: "Struggled", tone: "gold" },
  { rating: 3, label: "Good", sub: "Recalled", tone: "sand" },
  { rating: 4, label: "Easy", sub: "Effortless", tone: "sage" },
];

export function FlashcardsView({
  documents = [],
  cards = [],
  topics = [],
  totalDue = 0,
  totalNew = 0,
  sessionData,
  loading,
  sessionLoading,
  drafts = [],
  draftsDocName = "",
  draftLoading = false,
  savingDrafts = false,
  onGenerateDrafts,
  onClearDrafts,
  onSaveDrafts,
  onStartSession,
  onReviewCard,
  onUpdateCard,
  onDeleteCard,
  onExplainMissed,
  onOpenUpload,
}) {
  const [editableDrafts, setEditableDrafts] = useState([]);
  const [selectedDocId, setSelectedDocId] = useState("");
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const [missedPrompt, setMissedPrompt] = useState(null);
  const [showManageDeck, setShowManageDeck] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editQ, setEditQ] = useState("");
  const [editA, setEditA] = useState("");

  useEffect(() => {
    if (!selectedDocId && documents.length > 0) {
      setSelectedDocId(documents[0].id);
    }
  }, [documents, selectedDocId]);

  useEffect(() => {
    setEditableDrafts(drafts.map((d) => ({ ...d })));
  }, [drafts]);

  const sessionCards = sessionData?.cards || [];
  const currentCard = sessionCards[cardIndex] || null;

  useEffect(() => {
    setCardIndex(0);
    setIsFlipped(false);
    setMissedPrompt(null);
  }, [sessionData]);

  // Keyboard shortcut: Space flips card
  useEffect(() => {
    const onKey = (e) => {
      if (!currentCard || editableDrafts.length > 0 || editingId) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.code === "Space") {
        e.preventDefault();
        setIsFlipped((f) => !f);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentCard, editableDrafts.length, editingId]);

  const handleRate = async (rating) => {
    if (!currentCard || reviewing) return;
    setReviewing(true);
    try {
      const res = await onReviewCard(currentCard.id, rating);
      if (res?.should_explain && res?.explain_prompt) {
        setMissedPrompt({
          prompt: res.explain_prompt,
          question: currentCard.question,
          clusterLabel: currentCard.cluster_label,
        });
      } else {
        setMissedPrompt(null);
        setIsFlipped(false);
        setCardIndex((i) => i + 1);
      }
    } finally {
      setReviewing(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-[1040px] mx-auto p-6 space-y-5">
        <SmoothLoader size="md" label="Loading flashcard schedule..." />
        <Skeleton count={3} className="h-28" />
      </div>
    );
  }

  return (
    <div className="min-h-full p-5 min-[820px]:p-7 max-w-[1040px] mx-auto space-y-5 pb-24 min-[820px]:pb-8">
      {/* Top Due Summary & Generator Bar */}
      <div className="anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-5 shadow-warm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-3 py-1 rounded-full bg-[#2e2820] text-[#d6b88d] text-[12px] font-semibold">
              {totalDue} due now
            </span>
            <span className="px-3 py-1 rounded-full bg-[#1c2a23] text-[#6fa388] text-[12px] font-semibold">
              {totalNew} new
            </span>
            <span className="text-[12.5px] text-[#878073]">
              {cards.length} total cards
            </span>
          </div>
          <p className="text-[13px] text-[#bdb4a4]">
            Weakest due cards appear first, mixed with new concepts. Ratings update Quiz &amp; Library mastery.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {cards.length > 0 && (
            <button
              type="button"
              onClick={() => onStartSession(null)}
              disabled={sessionLoading}
              className="min-h-[44px] px-4 py-2 rounded-full bg-[#d6b88d] text-[#161719] text-[13px] font-semibold hover:bg-[#e5cba4] active:scale-[0.97] transition-all cursor-pointer"
            >
              {sessionLoading ? "Building deck..." : "Study due cards"}
            </button>
          )}

          {documents.length > 0 && (
            <div className="flex items-center gap-1.5">
              <select
                aria-label="Choose document for flashcards"
                value={selectedDocId}
                onChange={(e) => setSelectedDocId(e.target.value)}
                className="min-h-[44px] max-w-[170px] px-3 rounded-full bg-[#111214] border border-[#2f3137] text-[12.5px] text-[#f2ece1] focus:border-[#d6b88d] focus:outline-none"
              >
                {documents.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.filename}
                  </option>
                ))}
              </select>
              <button
                type="button"
                disabled={draftLoading || !selectedDocId}
                onClick={() => onGenerateDrafts(selectedDocId)}
                className="min-h-[44px] px-4 py-2 rounded-full bg-[#2e2820] border border-[#d6b88d]/35 text-[#d6b88d] text-[12.5px] font-medium hover:bg-[#d6b88d] hover:text-[#161719] flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{draftLoading ? "Drafting..." : "Create cards"}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Review & Edit Generated Draft Cards Before Saving */}
      {editableDrafts.length > 0 && (
        <section
          aria-label="Review and edit generated flashcards"
          className="anim-rise bg-[#1f2024] border border-[#d6b88d]/50 rounded-[22px] p-5 shadow-warm-lg space-y-4"
        >
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <h2 className="font-heading text-[20px] font-semibold text-[#f2ece1]">
                Review &amp; edit cards before saving
              </h2>
              <p className="text-[12.5px] text-[#bdb4a4]">
                Generated from <strong className="text-[#f2ece1]">{draftsDocName || "your notes"}</strong>. Edit any question or answer before adding to your spaced-repetition deck.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setEditableDrafts((prev) => [
                    ...prev,
                    {
                      id: `manual-${Date.now()}`,
                      question: "",
                      answer: "",
                      doc_id: selectedDocId || "",
                      cluster_id: 0,
                      cluster_label: "Study Notes",
                      source_file: draftsDocName || "Custom card",
                      page: 1,
                      source_passage: "",
                    },
                  ])
                }
                className="min-h-[40px] px-3 rounded-full bg-[#111214] border border-[#2f3137] text-[12.5px] text-[#f2ece1] hover:border-[#d6b88d] flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add blank</span>
              </button>
              <button
                type="button"
                onClick={onClearDrafts}
                className="min-h-[40px] px-3 rounded-full text-[12.5px] text-[#bdb4a4] hover:text-[#f2ece1] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={savingDrafts}
                onClick={() => onSaveDrafts(editableDrafts)}
                className="min-h-[40px] px-4 rounded-full bg-[#d6b88d] text-[#161719] text-[12.5px] font-semibold hover:bg-[#e5cba4] flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{savingDrafts ? "Saving..." : `Save ${editableDrafts.length} cards`}</span>
              </button>
            </div>
          </div>

          <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
            {editableDrafts.map((d, idx) => (
              <div
                key={d.id || idx}
                className="rounded-[16px] bg-[#161719] border border-[#2f3137] p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#878073]">
                  <span>
                    Card #{idx + 1} · {d.source_file || "Note"} (p.{d.page ?? 1}) ·{" "}
                    <span className="text-[#d6b88d]">{d.cluster_label}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setEditableDrafts((prev) => prev.filter((_, i) => i !== idx))
                    }
                    aria-label={`Remove draft ${idx + 1}`}
                    className="p-1.5 rounded-full text-[#878073] hover:text-[#d47459] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <input
                  type="text"
                  value={d.question}
                  onChange={(e) =>
                    setEditableDrafts((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, question: e.target.value } : item
                      )
                    )
                  }
                  placeholder="Front question..."
                  className="w-full min-h-[40px] px-3 rounded-[12px] bg-[#111214] border border-[#2f3137] text-[13.5px] text-[#f2ece1] focus:border-[#d6b88d] focus:outline-none"
                />

                <textarea
                  rows={2}
                  value={d.answer}
                  onChange={(e) =>
                    setEditableDrafts((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, answer: e.target.value } : item
                      )
                    )
                  }
                  placeholder="Back answer..."
                  className="w-full px-3 py-2 rounded-[12px] bg-[#111214] border border-[#2f3137] text-[13px] text-[#bdb4a4] focus:border-[#d6b88d] focus:outline-none"
                />

                {d.source_passage && (
                  <p className="text-[11.5px] text-[#878073] line-clamp-2 italic">
                    Source: "{d.source_passage}"
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Main Content: Topics Due List + Interactive 3D Flip Deck */}
      {documents.length === 0 && cards.length === 0 ? (
        <div className="py-12 flex justify-center">
          <EmptyState
            icon={<Layers className="w-5 h-5" />}
            title="No flashcards yet"
            description="Upload your study notes first, then generate and review Q&A flashcards backed by spaced repetition."
            ctaLabel="Upload notes"
            onCta={onOpenUpload}
          />
        </div>
      ) : cards.length === 0 && editableDrafts.length === 0 ? (
        <div className="bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-8 text-center space-y-3">
          <h2 className="font-heading text-[22px] font-semibold text-[#f2ece1]">
            Ready to build your flashcard deck
          </h2>
          <p className="text-[13.5px] text-[#bdb4a4] max-w-md mx-auto">
            Click <strong className="text-[#d6b88d]">Create cards</strong> above to generate Q&amp;A cards from your uploaded notes and review them before saving.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 min-[820px]:grid-cols-[310px_1fr] gap-5 items-start">
          {/* Due per topic */}
          <aside className="bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-4 shadow-warm space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <h2 className="font-heading text-[18px] font-semibold text-[#f2ece1]">
                Due by topic
              </h2>
              <button
                type="button"
                onClick={() => setShowManageDeck((v) => !v)}
                className="text-[12px] text-[#d6b88d] hover:underline cursor-pointer"
              >
                {showManageDeck ? "Back to study" : `Manage (${cards.length})`}
              </button>
            </div>

            {topics.map((t) => {
              const color = getClusterColor(t.cluster_id);
              return (
                <button
                  key={t.cluster_id}
                  type="button"
                  onClick={() => {
                    setShowManageDeck(false);
                    onStartSession(t.cluster_id);
                  }}
                  className="card-3d-hover w-full text-left rounded-[16px] border border-[#2f3137] bg-[#161719]/65 hover:border-[#d6b88d] p-3.5 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: color }}
                      />
                      <span className="text-[13.5px] font-semibold text-[#f2ece1] truncate">
                        {t.cluster_label}
                      </span>
                    </span>
                    <span className="text-[11.5px] font-semibold text-[#d6b88d] shrink-0">
                      {t.due_count} due
                    </span>
                  </div>
                  <div className="text-[11.5px] text-[#878073]">
                    {t.new_count} new · {t.total_count} total
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Study Flip Card OR Manage Deck */}
          {showManageDeck ? (
            <div className="bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-5 shadow-warm space-y-3">
              <h3 className="font-heading text-[18px] font-semibold text-[#f2ece1]">
                Saved flashcards ({cards.length})
              </h3>
              <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
                {cards.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-[16px] bg-[#161719] border border-[#2f3137] p-3.5 space-y-2"
                  >
                    {editingId === c.id ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={editQ}
                          onChange={(e) => setEditQ(e.target.value)}
                          className="w-full min-h-[38px] px-3 rounded-[10px] bg-[#111214] border border-[#2f3137] text-[13.5px] text-[#f2ece1]"
                        />
                        <textarea
                          rows={2}
                          value={editA}
                          onChange={(e) => setEditA(e.target.value)}
                          className="w-full px-3 py-2 rounded-[10px] bg-[#111214] border border-[#2f3137] text-[13px] text-[#bdb4a4]"
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={async () => {
                              await onUpdateCard(c.id, editQ, editA);
                              setEditingId(null);
                            }}
                            className="min-h-[34px] px-3 rounded-full bg-[#d6b88d] text-[#161719] text-[12px] font-semibold cursor-pointer"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="min-h-[34px] px-3 rounded-full text-[12px] text-[#bdb4a4] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 space-y-1">
                          <div className="text-[11.5px] text-[#d6b88d]">
                            {c.cluster_label} ·{" "}
                            {c.is_new
                              ? "New"
                              : c.is_due
                                ? "Due now"
                                : `Next in ${Math.max(1, Math.round(c.interval_days || 1))}d`}
                          </div>
                          <div className="text-[14px] font-medium text-[#f2ece1]">
                            {c.question}
                          </div>
                          <div className="text-[12.5px] text-[#bdb4a4]">{c.answer}</div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(c.id);
                              setEditQ(c.question);
                              setEditA(c.answer);
                            }}
                            aria-label="Edit flashcard"
                            className="p-2 rounded-full text-[#878073] hover:text-[#f2ece1] cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteCard(c.id)}
                            aria-label="Delete flashcard"
                            className="p-2 rounded-full text-[#878073] hover:text-[#d47459] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : !currentCard ? (
            <div className="anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-8 shadow-warm text-center space-y-3">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#1c2a23] text-[#6fa388] text-[12px] font-semibold">
                All caught up
              </div>
              <h3 className="font-heading text-[24px] font-semibold text-[#f2ece1]">
                Session complete
              </h3>
              <p className="text-[13.5px] text-[#bdb4a4]">
                No more due cards right now. Your ratings have updated your Quiz &amp; Library mastery.
              </p>
              <button
                type="button"
                onClick={() => onStartSession(null)}
                className="min-h-[44px] px-5 rounded-full bg-[#d6b88d] text-[#161719] text-[13px] font-semibold hover:bg-[#e5cba4] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Check for due cards</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[12.5px] text-[#bdb4a4] px-1">
                <span>
                  Card {cardIndex + 1} of {sessionCards.length} ·{" "}
                  <strong className="text-[#f2ece1]">{currentCard.cluster_label}</strong>
                </span>
                <span>
                  {currentCard.is_new
                    ? "New card"
                    : `Ease ${(currentCard.ease_factor || 2.5).toFixed(2)} · Reps ${currentCard.repetitions || 0}`}
                </span>
              </div>

              {/* 3D Flip Card */}
              <div
                className="flip-scene"
                onClick={() => setIsFlipped((f) => !f)}
                role="button"
                tabIndex={0}
                aria-label={isFlipped ? "Showing answer. Click to show question." : "Showing question. Click to reveal answer."}
                onKeyDown={(e) => {
                  if (e.key === "Enter") setIsFlipped((f) => !f);
                }}
              >
                <div className={`flip-card min-h-[260px] ${isFlipped ? "is-flipped" : ""}`}>
                  {/* Front */}
                  <div className="flip-face bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-6 sm:p-8 shadow-warm-lg flex flex-col justify-between">
                    <div className="flex items-center justify-between text-[11.5px] text-[#878073]">
                      <span>Question</span>
                      <span>Click or press Space to flip</span>
                    </div>
                    <h3 className="font-heading text-[23px] sm:text-[26px] font-semibold text-[#f2ece1] leading-snug my-auto py-4">
                      {currentCard.question}
                    </h3>
                    <div className="text-[12px] text-[#d6b88d]">
                      {currentCard.source_file ? `${currentCard.source_file} · p.${currentCard.page ?? 1}` : ""}
                    </div>
                  </div>

                  {/* Back */}
                  <div className="flip-face flip-face-back bg-[#1f2024] border border-[#d6b88d]/45 rounded-[22px] p-6 sm:p-8 shadow-warm-lg flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between text-[11.5px] text-[#d6b88d]">
                      <span>Answer</span>
                      <span>{currentCard.source_file ? `${currentCard.source_file} · p.${currentCard.page ?? 1}` : ""}</span>
                    </div>
                    <p className="text-[16px] text-[#f2ece1] leading-relaxed my-auto">
                      {currentCard.answer}
                    </p>
                    {currentCard.source_passage && (
                      <div className="rounded-[12px] bg-[#111214] border border-[#2f3137] px-3 py-2 text-[12px] text-[#bdb4a4]">
                        <span className="text-[#878073]">Source: </span>
                        {currentCard.source_passage}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Missed-card Explain in Ask CTA */}
              {missedPrompt ? (
                <div className="anim-rise rounded-[18px] bg-[#301f1b] border border-[#d47459]/45 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-[13px] font-semibold text-[#f2ece1]">
                      Marked for quick review — it will return in 10 minutes
                    </div>
                    <p className="text-[12.5px] text-[#bdb4a4]">
                      Want the AI tutor to break down "{missedPrompt.question}" from your passage?
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onExplainMissed(missedPrompt.prompt)}
                      className="min-h-[40px] px-4 rounded-full bg-[#d6b88d] text-[#161719] text-[12.5px] font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Explain in Ask</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMissedPrompt(null);
                        setIsFlipped(false);
                        setCardIndex((i) => i + 1);
                      }}
                      className="min-h-[40px] px-3.5 rounded-full bg-[#1f2024] border border-[#2f3137] text-[12.5px] text-[#f2ece1] cursor-pointer"
                    >
                      Next card
                    </button>
                  </div>
                </div>
              ) : (
                isFlipped && (
                  <div className="anim-rise grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {RATINGS.map((r) => {
                      const hint = currentCard.interval_hints?.[String(r.rating)] || "";
                      const toneCls =
                        r.tone === "coral"
                          ? "border-[#d47459]/45 bg-[#301f1b] text-[#d47459] hover:border-[#d47459]"
                          : r.tone === "gold"
                            ? "border-[#d9a84e]/45 bg-[#2e271b] text-[#d9a84e] hover:border-[#d9a84e]"
                            : r.tone === "sage"
                              ? "border-[#6fa388]/45 bg-[#1c2a23] text-[#6fa388] hover:border-[#6fa388]"
                              : "border-[#d6b88d]/45 bg-[#2e2820] text-[#d6b88d] hover:border-[#d6b88d]";
                      return (
                        <button
                          key={r.rating}
                          type="button"
                          disabled={reviewing}
                          onClick={() => handleRate(r.rating)}
                          className={`min-h-[54px] rounded-[16px] border px-3 py-2 flex flex-col items-center justify-center transition-all active:scale-[0.97] cursor-pointer ${toneCls}`}
                        >
                          <span className="text-[13.5px] font-semibold">{r.label}</span>
                          <span className="text-[11px] opacity-85">
                            {hint || r.sub}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
