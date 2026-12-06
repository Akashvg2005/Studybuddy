import React from "react";
import { BookMarked, BookOpen, CheckSquare, Layers, MessageCircle, User } from "lucide-react";

export const TABS = [
  { id: "guide", label: "Guide", icon: BookMarked },
  { id: "cards", label: "Cards", icon: Layers },
  { id: "ask", label: "Ask", icon: MessageCircle },
  { id: "quiz", label: "Quiz", icon: CheckSquare },
  { id: "library", label: "Library", icon: BookOpen },
];

export function TabNav({ activeTab, onSelectTab, user, onOpenAuth }) {
  const initial = (user?.displayName || user?.email || "S").charAt(0).toUpperCase();

  return (
    <aside
      aria-label="Primary Navigation"
      className="anim-rail-in fixed bottom-0 inset-x-0 z-30 h-[68px] bg-[#1f2024] border-t border-[#2f3137] flex items-center justify-around px-2 min-[820px]:static min-[820px]:h-full min-[820px]:w-[76px] min-[820px]:flex-col min-[820px]:justify-between min-[820px]:border-t-0 min-[820px]:border-r min-[820px]:py-5 min-[820px]:px-2 shrink-0"
    >
      {/* Brand Mark */}
      <div className="hidden min-[820px]:flex flex-col items-center gap-1">
        <div
          aria-hidden="true"
          className="w-10 h-10 rounded-full bg-[#d6b88d] text-[#161719] flex items-center justify-center font-heading italic font-semibold text-[20px] shadow-warm transition-transform duration-300 hover:scale-105"
        >
          s
        </div>
      </div>

      {/* Tab buttons */}
      <nav
        role="tablist"
        aria-label="StudyBuddy views"
        className="flex items-center justify-around w-full min-[820px]:flex-col min-[820px]:gap-2"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={tab.label}
              onClick={() => onSelectTab(tab.id)}
              style={{ transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)" }}
              className={`min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-[16px] flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-all duration-300 active:scale-95 cursor-pointer ${
                isActive
                  ? "bg-[#2e2820] text-[#d6b88d] ring-1 ring-[#d6b88d]/35"
                  : "text-[#bdb4a4] hover:bg-[#282a30] hover:text-[#f2ece1]"
              }`}
            >
              <Icon className="w-[19px] h-[19px]" strokeWidth={isActive ? 2.2 : 1.8} />
              <span>{tab.label}</span>
            </button>
          );
        })}

        {/* Mobile inline avatar button */}
        <button
          type="button"
          onClick={onOpenAuth}
          aria-label={user ? `Account: ${user.email || user.displayName}` : "Sign in or register"}
          className="min-[820px]:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full cursor-pointer active:scale-95 transition-transform"
        >
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt=""
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full object-cover border border-[#2f3137]"
            />
          ) : (
            <span
              className={`w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-semibold ${
                user
                  ? "bg-[#d6b88d] text-[#161719]"
                  : "bg-[#111214] text-[#bdb4a4] border border-[#2f3137]"
              }`}
            >
              {user ? initial : <User className="w-4 h-4" />}
            </span>
          )}
        </button>
      </nav>

      {/* Desktop bottom avatar */}
      <div className="hidden min-[820px]:flex flex-col items-center">
        <button
          type="button"
          onClick={onOpenAuth}
          aria-label={user ? `Account: ${user.email || user.displayName}` : "Sign in or register"}
          title={user ? `${user.displayName || user.email} (click to manage)` : "Sign in / Register"}
          className="min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
        >
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt=""
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover border border-[#d6b88d]/45 shadow-warm"
            />
          ) : (
            <span
              className={`w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-semibold border transition-colors ${
                user
                  ? "bg-[#d6b88d] text-[#161719] border-[#d6b88d]"
                  : "bg-[#111214] text-[#bdb4a4] border-[#2f3137] hover:border-[#d6b88d]"
              }`}
            >
              {user ? initial : <User className="w-4 h-4" />}
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}
