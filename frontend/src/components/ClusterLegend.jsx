import React from "react";
import { getClusterColor } from "../theme";

export function ClusterLegend({
  clusters = [],
  isolatedClusterId,
  onToggleCluster,
  onClearIsolation,
}) {
  if (!clusters.length) return null;

  return (
    <div
      aria-label="Topic cluster legend"
      className="flex items-center gap-1.5 overflow-x-auto sm:flex-wrap max-w-[min(560px,calc(100vw-32px))] pb-0.5"
    >
      {isolatedClusterId !== null && (
        <button
          type="button"
          onClick={() => onClearIsolation?.()}
          className="map-glass shrink-0 min-h-[38px] px-3 py-1.5 rounded-full border border-[#d6b88d]/50 text-[12px] font-medium text-[#d6b88d] hover:bg-[#d6b88d] hover:text-[#161719] active:scale-[0.96] transition-all duration-200 cursor-pointer shadow-warm"
        >
          Show all topics
        </button>
      )}
      {clusters.map((cluster) => {
        const color = getClusterColor(cluster.id);
        const isIsolated = isolatedClusterId === cluster.id;
        return (
          <button
            key={cluster.id}
            type="button"
            onClick={() => onToggleCluster(cluster.id)}
            aria-pressed={isIsolated}
            title={
              isIsolated
                ? `Showing ${cluster.label} (click to show all)`
                : `Focus on ${cluster.label}`
            }
            style={{ transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)" }}
            className={`map-glass shrink-0 min-h-[38px] px-3 py-1.5 rounded-full border text-[12px] font-medium flex items-center gap-2 shadow-warm hover:-translate-y-0.5 active:scale-[0.96] transition-all duration-250 cursor-pointer ${
              isIsolated
                ? "border-[#d6b88d] bg-[#d6b88d] text-[#161719]"
                : "border-[#2f3137] text-[#f2ece1] hover:border-[#d6b88d]"
            }`}
          >
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{
                backgroundColor: isIsolated ? "#161719" : color,
                boxShadow: isIsolated ? "none" : `0 0 8px ${color}66`,
              }}
              aria-hidden="true"
            />
            <span className="truncate max-w-[150px]">{cluster.label}</span>
            <span
              className={`text-[11px] ${
                isIsolated ? "text-[#161719]/75" : "text-[#878073]"
              }`}
            >
              {cluster.chunk_count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
