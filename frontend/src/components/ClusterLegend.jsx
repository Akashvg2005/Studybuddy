import React from "react";
import { getClusterColor } from "../theme";

export function ClusterLegend({ clusters = [], isolatedClusterId, onToggleCluster }) {
  if (!clusters.length) return null;

  return (
    <div
      aria-label="Topic cluster legend"
      className="flex flex-wrap items-center gap-1.5 max-w-[min(460px,calc(100vw-32px))]"
    >
      {clusters.map((cluster) => {
        const color = getClusterColor(cluster.id);
        const isIsolated = isolatedClusterId === cluster.id;
        return (
          <button
            key={cluster.id}
            type="button"
            onClick={() => onToggleCluster(cluster.id)}
            aria-pressed={isIsolated}
            style={{ transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)" }}
            className={`map-glass min-h-[38px] px-3 py-1.5 rounded-full border text-[12px] font-medium flex items-center gap-2 shadow-warm transition-all duration-250 cursor-pointer ${
              isIsolated
                ? "border-[#201d18] bg-[#201d18] text-[#fffdf8]"
                : "border-[#e4ddcf] text-[#201d18] hover:border-[#c4552b]"
            }`}
          >
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: color }}
              aria-hidden="true"
            />
            <span className="truncate max-w-[150px]">{cluster.label}</span>
            <span
              className={`text-[11px] ${
                isIsolated ? "text-[#efeae0]" : "text-[#8d8577]"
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
