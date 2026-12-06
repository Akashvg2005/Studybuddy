import React from "react";

export function SuggestionCards({ hasDocuments, onSelectPrompt }) {
  const suggestions = hasDocuments
    ? [
        {
          label: "Core Summary",
          question: "Summarize the key concepts from my uploaded notes.",
        },
        {
          label: "Deep Dive",
          question: "Explain the most complex concept in my notes step-by-step.",
        },
        {
          label: "Active Recall",
          question: "Give me 3 short practice questions based on my notes.",
        },
        {
          label: "Revision Sheet",
          question: "Create a quick bulleted revision sheet of definitions and terms.",
        },
      ]
    : [
        {
          label: "Intuition",
          question: "Explain gradient descent using a simple everyday analogy.",
        },
        {
          label: "Compare & Contrast",
          question: "Compare mitosis and meiosis in key stages and outcomes.",
        },
        {
          label: "Concept Breakdown",
          question: "How do transformers use self-attention to process sequences?",
        },
        {
          label: "Study Plan",
          question: "Build a 5-day active recall plan for mastering a dense textbook chapter.",
        },
      ];

  return (
    <div className="my-auto py-8 px-2 max-w-[680px] mx-auto w-full text-center">
      <h2 className="anim-rise font-heading text-[28px] min-[820px]:text-[34px] font-semibold tracking-tight text-[#f2ece1] mb-6">
        What are we <span className="text-[#d6b88d] italic">studying</span> today?
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
        {suggestions.map((item, idx) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onSelectPrompt(item.question)}
            style={{
              "--stagger": `${(idx + 1) * 60}ms`,
              transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)",
            }}
            className="anim-rise card-3d-hover bg-[#1f2024] border border-[#2f3137] rounded-[16px] p-4 shadow-warm hover:border-[#d6b88d] cursor-pointer min-h-[44px]"
          >
            <div className="text-[13px] font-semibold text-[#f2ece1] mb-1">
              {item.label}
            </div>
            <div className="text-[13px] text-[#bdb4a4] leading-snug">
              {item.question}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
