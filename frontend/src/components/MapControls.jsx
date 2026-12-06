import React from "react";
import { List, Maximize2, Minus, Plus } from "lucide-react";

export function MapControls({
  onZoomIn,
  onZoomOut,
  onFit,
  is2DMode,
  onToggle2D,
}) {
  return (
    <div
      aria-label="Map zoom and view controls"
      className="map-glass border border-[#2f3137] rounded-[22px] shadow-warm p-1.5 flex items-center gap-1"
    >
      <button
        type="button"
        onClick={onZoomIn}
        aria-label="Zoom in"
        title="Zoom in"
        className="min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#f2ece1] hover:bg-[#27292f] hover:text-[#d6b88d] active:scale-[0.94] transition-all duration-200 cursor-pointer"
      >
        <Plus className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={onZoomOut}
        aria-label="Zoom out"
        title="Zoom out"
        className="min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center text-[#f2ece1] hover:bg-[#27292f] hover:text-[#d6b88d] active:scale-[0.94] transition-all duration-200 cursor-pointer"
      >
        <Minus className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={onFit}
        aria-label="Fit all nodes"
        title="Fit view"
        className="min-h-[44px] px-3 rounded-full flex items-center justify-center gap-1.5 text-[12.5px] font-medium text-[#f2ece1] hover:bg-[#27292f] hover:text-[#d6b88d] active:scale-[0.96] transition-all duration-200 cursor-pointer"
      >
        <Maximize2 className="w-3.5 h-3.5" />
        <span>Fit</span>
      </button>
      <div className="w-px h-6 bg-[#2f3137] mx-0.5" aria-hidden="true" />
      <button
        type="button"
        onClick={onToggle2D}
        aria-pressed={is2DMode}
        aria-label={is2DMode ? "Switch to 3D graph view" : "Switch to accessible 2D list view"}
        title={is2DMode ? "3D View" : "2D List"}
        className={`min-h-[44px] px-3 rounded-full flex items-center gap-1.5 text-[12.5px] font-medium active:scale-[0.96] transition-all duration-200 cursor-pointer ${
          is2DMode
            ? "bg-[#d6b88d] text-[#161719]"
            : "text-[#bdb4a4] hover:bg-[#27292f] hover:text-[#f2ece1]"
        }`}
      >
        <List className="w-3.5 h-3.5" />
        <span>{is2DMode ? "3D" : "2D List"}</span>
      </button>
    </div>
  );
}
