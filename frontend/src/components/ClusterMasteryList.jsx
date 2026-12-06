import React from "react";
import { getClusterColor } from "../theme";

export function ClusterMasteryList({
  clusters = [],
  selectedClusterId,
  onSelectCluster,
}) {
  return (
    <div
      className="anim-rise bg-[#1f2024] border border-[#2f3137] rounded-[22px] p-5 shadow-warm"
      style={{ "--stagger": "60ms" }}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading text-[18px] font-semibold text-[#f2ece1]">
          Weakest first
        </h2>
        <span className="text-[12px] text-[#878073]">
          {clusters.length} {clusters.length === 1 ? "topic" : "topics"}
        </span>
      </div>

      <div className="space-y-2.5">
        {clusters.map((cluster, idx) => {
          const isSelected = cluster.id === selectedClusterId;
          const isLowest = idx === 0;
          const pct = Math.round(cluster.masteryPct ?? 0);
          const color = getClusterColor(cluster.id);

          return (
            <button
              key={cluster.id}
              type="button"
              onClick={() => onSelectCluster(cluster)}
              style={{ transitionTimingFunction: "cubic-bezier(.2,.7,.2,1)" }}
              className={`card-3d-hover w-full text-left rounded-[16px] border p-3.5 cursor-pointer min-h-[44px] ${
                isSelected
                  ? "border-[#d6b88d] bg-[#2e2820]"
                  : "border-[#2f3137] bg-[#161719]/60 hover:border-[#d6b88d]/60 hover:bg-[#27292f]"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: color }}
                    aria-hidden="true"
                  />
                  <span className="text-[13.5px] font-semibold text-[#f2ece1] truncate">
                    {cluster.label}
                  </span>
                </span>
                <span className="text-[12.5px] font-semibold text-[#bdb4a4] shrink-0">
                  {pct}%
                </span>
              </div>

              {/* Progress bar growing from left */}
              <div className="h-1.5 w-full rounded-full bg-[#111214] overflow-hidden">
                <div
                  className="anim-bar-x h-full rounded-full"
                  style={{
                    width: `${Math.max(4, pct)}%`,
                    backgroundColor: color,
                    "--stagger": `${idx * 60}ms`,
                  }}
                />
              </div>

              {isLowest && (
                <div className="mt-2 text-[11.5px] font-medium text-[#d6b88d]">
                  Start here · lowest mastery
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
