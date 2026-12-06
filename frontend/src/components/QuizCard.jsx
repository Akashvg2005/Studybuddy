import React, { useState } from "react";
import { Check, CheckSquare, X } from "lucide-react";
import { EmptyState } from "./EmptyState";
import { Skeleton, SmoothLoader } from "./Skeleton";

const LETTERS = ["A", "B", "C", "D"];

export function QuizCard({
  quiz,
  loading,
  error,
  onRetry,
  currentIndex,
  answersMap,
  feedbackMap,
  checking,
  submitting,
  completedAttempt,
  onSelectAnswer,
  onNextQuestion,
  onFinishQuiz,
  onStartNewQuiz,
}) {
  const [shortInput, setShortInput] = useState("");

  if (loading) {
    return (
      <div className="bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-6 shadow-warm space-y-5">
        <SmoothLoader size="md" label="Generating grounded quiz questions..." />
        <Skeleton className="h-3 w-full rounded-full" />
        <Skeleton className="h-9 w-4/5" />
        <Skeleton count={4} className="h-14" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center">
        <EmptyState
          icon={<CheckSquare className="w-5 h-5" />}
          title="Could not generate quiz"
          description={error}
          ctaLabel="Retry"
          onCta={onRetry}
        />
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-8 shadow-warm text-center">
        <h3 className="font-heading text-[22px] font-semibold text-[#f2ece1] mb-2">
          Ready to practice
        </h3>
        <p className="text-[14px] text-[#bdb4a4]">
          Select a topic cluster on the left to generate a 5-question quiz grounded in your notes.
        </p>
      </div>
    );
  }

  if (completedAttempt) {
    return (
      <div className="anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-7 shadow-warm text-center">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#1c2a23] border border-[#6fa388]/30 text-[#6fa388] text-[12px] font-semibold mb-3">
          Quiz saved
        </div>
        <h2 className="font-heading text-[32px] font-semibold text-[#f2ece1] mb-1">
          {completedAttempt.score} of {completedAttempt.total} ({completedAttempt.percentage}%)
        </h2>
        <p className="text-[14px] text-[#bdb4a4] mb-6">
          Topic: {completedAttempt.cluster_label}
        </p>
        <button
          type="button"
          onClick={onStartNewQuiz}
          className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold hover:bg-[#e5cba4] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer"
        >
          Practice another round
        </button>
      </div>
    );
  }

  const questions = quiz.questions || [];
  const question = questions[currentIndex];
  if (!question) return null;

  const qid = question.id;
  const userAns = answersMap[qid];
  const feedback = feedbackMap[qid];
  const isAnswered = Boolean(feedback);

  const answeredCount = Object.keys(feedbackMap).length;
  const correctSoFar = Object.values(feedbackMap).filter((f) => f.is_correct).length;
  const isLast = currentIndex === questions.length - 1;

  return (
    <div
      className="anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-6 shadow-warm flex flex-col gap-5"
      style={{ "--stagger": "120ms" }}
    >
      {/* Progress segments */}
      <div className="space-y-2">
        <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${questions.length}, minmax(0, 1fr))` }}>
          {questions.map((q, idx) => {
            const done = Boolean(feedbackMap[q.id]);
            const isCurr = idx === currentIndex;
            return (
              <div
                key={q.id}
                className={`h-1.5 rounded-full transition-colors duration-300 ${
                  done ? "bg-[#f2ece1]" : isCurr ? "bg-[#d6b88d]" : "bg-[#111214]"
                }`}
              />
            );
          })}
        </div>
        <div className="flex items-center justify-between text-[12.5px] text-[#bdb4a4]">
          <span>
            Question {currentIndex + 1} of {questions.length} ·{" "}
            <strong className="font-medium text-[#f2ece1]">{quiz.cluster_label}</strong>
          </span>
        </div>
      </div>

      {/* Fraunces 26px question */}
      <h3 className="font-heading text-[24px] min-[820px]:text-[26px] font-semibold text-[#f2ece1] leading-[1.3] whitespace-pre-wrap">
        {question.question}
      </h3>

      {/* Lettered answer rows A–D or short answer fallback */}
      {question.options && question.options.length > 0 ? (
        <div className="space-y-2.5">
          {question.options.map((opt, idx) => {
            const letter = LETTERS[idx] || String(idx + 1);
            const isChosen = userAns === opt;
            const isCorrectOpt = feedback && feedback.correct_answer === opt;
            const isWrongChosen = isAnswered && isChosen && !feedback.is_correct;

            let rowStyle =
              "border-[#2f3137] bg-[#161719]/60 text-[#f2ece1] hover:border-[#d6b88d] hover:bg-[#27292f] hover:translate-x-[3px] active:scale-[0.985]";
            if (isAnswered) {
              if (isCorrectOpt) {
                rowStyle = "border-[#6fa388] bg-[#1c2a23] text-[#f2ece1]";
              } else if (isWrongChosen) {
                rowStyle = "border-[#d47459] bg-[#301f1b] text-[#f2ece1]";
              } else {
                rowStyle = "border-[#2f3137] bg-[#161719]/40 text-[#878073] opacity-70";
              }
            }

            return (
              <button
                key={opt}
                type="button"
                disabled={isAnswered || checking}
                onClick={() => onSelectAnswer(qid, opt)}
                style={{ transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)" }}
                className={`w-full text-left min-h-[52px] px-4 py-3 rounded-[16px] border flex items-center justify-between gap-3 transition-all duration-250 ${
                  isAnswered || checking ? "cursor-default" : "cursor-pointer"
                } ${rowStyle}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-semibold shrink-0 ${
                      isAnswered && isCorrectOpt
                        ? "bg-[#6fa388] text-[#161719]"
                        : isWrongChosen
                          ? "bg-[#d47459] text-[#161719]"
                          : "bg-[#27292f] text-[#bdb4a4]"
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="text-[14.5px] leading-snug">{opt}</span>
                </div>

                {isAnswered && isCorrectOpt && (
                  <Check className="w-4 h-4 text-[#6fa388] shrink-0" />
                )}
                {isWrongChosen && <X className="w-4 h-4 text-[#d47459] shrink-0" />}
              </button>
            );
          })}
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (shortInput.trim() && !isAnswered) {
              onSelectAnswer(qid, shortInput.trim());
            }
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={isAnswered ? userAns || "" : shortInput}
            onChange={(e) => setShortInput(e.target.value)}
            disabled={isAnswered || checking}
            placeholder="Type your answer..."
            className="flex-1 min-h-[44px] px-4 rounded-[16px] bg-[#111214] border border-[#2f3137] text-[14.5px] text-[#f2ece1] placeholder-[#878073]"
          />
          {!isAnswered && (
            <button
              type="submit"
              disabled={!shortInput.trim() || checking}
              className="min-h-[44px] px-5 rounded-full bg-[#d6b88d] text-[#161719] text-[13px] font-semibold hover:bg-[#e5cba4] active:scale-[0.96] transition-all duration-200 cursor-pointer"
            >
              Check
            </button>
          )}
        </form>
      )}

      {/* Explanation + source reference */}
      {isAnswered && (
        <div
          className={`anim-rise rounded-[16px] p-4 border text-[13.5px] leading-relaxed ${
            feedback.is_correct
              ? "bg-[#1c2a23]/80 border-[#6fa388]/40 text-[#f2ece1]"
              : "bg-[#301f1b]/80 border-[#d47459]/40 text-[#f2ece1]"
          }`}
        >
          <div className="font-semibold mb-1">
            {feedback.is_correct
              ? "Correct"
              : `Correct answer: ${feedback.correct_answer}`}
          </div>
          {feedback.explanation && (
            <p className="text-[#bdb4a4]">{feedback.explanation}</p>
          )}
          {feedback.source_ref && (
            <p className="text-[12px] text-[#878073] mt-1.5">
              Source: {feedback.source_ref}
            </p>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="pt-2 flex items-center justify-between gap-3 flex-wrap border-t border-[#2f3137]">
        <span className="px-3.5 py-1.5 rounded-full bg-[#111214] border border-[#2f3137] text-[#f2ece1] text-[12.5px] font-medium">
          Score {correctSoFar} of {answeredCount} so far
        </span>

        {isAnswered && (
          <button
            type="button"
            disabled={submitting}
            onClick={() => {
              setShortInput("");
              if (isLast) onFinishQuiz();
              else onNextQuestion();
            }}
            className="min-h-[44px] px-5 py-2 rounded-full bg-[#d6b88d] text-[#161719] text-[13.5px] font-semibold hover:bg-[#e5cba4] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-200 cursor-pointer"
          >
            {submitting
              ? "Saving..."
              : isLast
                ? "Finish & save score"
                : "Next question"}
          </button>
        )}
      </div>
    </div>
  );
}
