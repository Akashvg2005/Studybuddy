import React from "react";
import { TabNav } from "./TabNav";
import { TopBar } from "./TopBar";

export function AppShell({
  activeTab,
  onSelectTab,
  searchQuery,
  onSearchChange,
  onOpenUpload,
  user,
  onOpenAuth,
  children,
}) {
  return (
    <div className="h-screen w-screen overflow-hidden bg-[#f6f3ec] text-[#201d18] flex flex-col min-[820px]:flex-row">
      <TabNav
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        user={user}
        onOpenAuth={onOpenAuth}
      />

      <div className="flex-1 min-w-0 flex flex-col pb-[68px] min-[820px]:pb-0 overflow-hidden">
        <TopBar
          activeTab={activeTab}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          onOpenUpload={onOpenUpload}
        />
        <main className="flex-1 min-h-0 relative flex flex-col overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
