import React from "react";
import { Globe, List, Maximize2, Minus, Plus } from "lucide-react";

export function MapControls({
  onZoomIn,
  onZoomOut,
  onFit,
  is2DMode,
  onSet2D,
  onToggle2D,
}) {
  const switchMode = (to2D) => {
    if (onSet2D) onSet2D(to2D);
    else if (to2D !== is2DMode) onToggle2D?.();
  };

  return (
    <div
      aria-label="Map zoom and view controls"
      className="map-glass border border-[#2f3137] rounded-[22px] shadow-warm p-1.5 flex items-center gap-1"
    >
      {!is2DMode && (
        <>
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
            aria-label="Reset camera view"
            title="Reset view"
            className="min-h-[44px] px-3 rounded-full flex items-center justify-center gap-1.5 text-[12.5px] font-medium text-[#f2ece1] hover:bg-[#27292f] hover:text-[#d6b88d] active:scale-[0.96] transition-all duration-200 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
          <div className="w-px h-6 bg-[#2f3137] mx-0.5" aria-hidden="true" />
        </>
      )}

      <div
        role="group"
        aria-label="Map view mode"
        className="inline-flex items-center p-0.5 rounded-full bg-[#111214] border border-[#2f3137]"
      >
        <button
          type="button"
          onClick={() => switchMode(false)}
          aria-pressed={!is2DMode}
          aria-label="3D Graph view"
          className={`min-h-[38px] px-3 rounded-full flex items-center gap-1.5 text-[12px] font-medium transition-all duration-200 cursor-pointer ${
            !is2DMode
              ? "bg-[#d6b88d] text-[#161719] font-semibold"
              : "text-[#bdb4a4] hover:text-[#f2ece1]"
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>3D</span>
        </button>
        <button
          type="button"
          onClick={() => switchMode(true)}
          aria-pressed={is2DMode}
          aria-label="Topic List view"
          className={`min-h-[38px] px-3 rounded-full flex items-center gap-1.5 text-[12px] font-medium transition-all duration-200 cursor-pointer ${
            is2DMode
              ? "bg-[#d6b88d] text-[#161719] font-semibold"
              : "text-[#bdb4a4] hover:text-[#f2ece1]"
          }`}
        >
          <List className="w-3.5 h-3.5" />
          <span>List</span>
        </button>
      </div>
    </div>
  );
}
