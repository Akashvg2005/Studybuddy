import React, { useEffect, useRef, useState } from "react";

const TAB_ORDER = { guide: 0, cards: 1, ask: 2, quiz: 3, library: 4 };

/**
 * Slides incoming and outgoing views 40px in the direction of tab travel
 * while setting visibility: hidden on inactive views so they don't capture input.
 */
export function ViewTransition({ activeTab, views }) {
  const prevTabRef = useRef(activeTab);
  const [transitionState, setTransitionState] = useState({
    current: activeTab,
    outgoing: null,
    direction: 1, // +1 forward (right), -1 backward (left)
  });

  useEffect(() => {
    const prev = prevTabRef.current;
    if (prev === activeTab) return;
    const dir = (TAB_ORDER[activeTab] ?? 0) >= (TAB_ORDER[prev] ?? 0) ? 1 : -1;
    prevTabRef.current = activeTab;

    setTransitionState({ current: activeTab, outgoing: prev, direction: dir });

    const timer = setTimeout(() => {
      setTransitionState((s) => ({ ...s, outgoing: null }));
    }, 460);
    return () => clearTimeout(timer);
  }, [activeTab]);

  return (
    <div className="relative flex-1 min-h-0 overflow-hidden">
      {Object.entries(views).map(([tabId, content]) => {
        const isCurrent = tabId === transitionState.current;
        const isOutgoing = tabId === transitionState.outgoing;
        const isVisible = isCurrent || isOutgoing;

        let transform = "translateX(0px)";
        let opacity = isCurrent ? 1 : 0;

        if (isOutgoing) {
          transform = `translateX(${transitionState.direction * -40}px)`;
          opacity = 0;
        } else if (!isCurrent) {
          const offsetDir =
            (TAB_ORDER[tabId] ?? 0) > (TAB_ORDER[transitionState.current] ?? 0) ? 1 : -1;
          transform = `translateX(${offsetDir * 40}px)`;
          opacity = 0;
        }

        return (
          <section
            key={tabId}
            aria-hidden={!isCurrent}
            style={{
              visibility: isVisible ? "visible" : "hidden",
              pointerEvents: isCurrent ? "auto" : "none",
              opacity,
              transform,
              transition: "opacity 450ms cubic-bezier(.2,.7,.2,1), transform 450ms cubic-bezier(.2,.7,.2,1)",
            }}
            className="absolute inset-0 overflow-y-auto"
          >
            {content}
          </section>
        );
      })}
    </div>
  );
}
