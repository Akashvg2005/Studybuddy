import React from "react";
import { BookOpen, CheckSquare, Compass, MessageCircle, User } from "lucide-react";

export const TABS = [
  { id: "map", label: "Map", icon: Compass },
  { id: "ask", label: "Ask", icon: MessageCircle },
  { id: "quiz", label: "Quiz", icon: CheckSquare },
  { id: "library", label: "Library", icon: BookOpen },
];

export function TabNav({ activeTab, onSelectTab, user, onOpenAuth }) {
  const initial = (user?.displayName || user?.email || "S").charAt(0).toUpperCase();

  return (
    <aside
      aria-label="Primary Navigation"
      className="anim-rail-in fixed bottom-0 inset-x-0 z-30 h-[68px] bg-[#fffdf8] border-t border-[#e4ddcf] flex items-center justify-around px-2 min-[820px]:static min-[820px]:h-full min-[820px]:w-[76px] min-[820px]:flex-col min-[820px]:justify-between min-[820px]:border-t-0 min-[820px]:border-r min-[820px]:py-5 min-[820px]:px-2 shrink-0"
    >
      {/* Brand Mark on desktop */}
      <div className="hidden min-[820px]:flex flex-col items-center gap-1">
        <div
          aria-hidden="true"
          className="w-10 h-10 rounded-full bg-[#201d18] text-[#fffdf8] flex items-center justify-center font-heading italic text-[20px] shadow-warm"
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
              className={`min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-[16px] flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-[#f6e3d9] text-[#c4552b]"
                  : "text-[#5c564b] hover:bg-[#efeae0] hover:text-[#201d18]"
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
          className="min-[820px]:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full cursor-pointer"
        >
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt=""
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full object-cover border border-[#e4ddcf]"
            />
          ) : (
            <span
              className={`w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-semibold ${
                user
                  ? "bg-[#201d18] text-[#fffdf8]"
                  : "bg-[#efeae0] text-[#5c564b] border border-[#e4ddcf]"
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
          className="min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-105 cursor-pointer"
        >
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt=""
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover border border-[#e4ddcf] shadow-warm"
            />
          ) : (
            <span
              className={`w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-semibold border transition-colors ${
                user
                  ? "bg-[#201d18] text-[#fffdf8] border-[#201d18]"
                  : "bg-[#efeae0] text-[#5c564b] border-[#e4ddcf] hover:border-[#c4552b]"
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
