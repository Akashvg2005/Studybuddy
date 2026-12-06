/**
 * Central design tokens for StudyBuddy's warm editorial theme.
 */
export const THEME = {
  colors: {
    bg: "#f6f3ec",
    panel: "#fffdf8",
    sunken: "#efeae0",
    border: "#e4ddcf",
    text: "#201d18",
    textSecondary: "#5c564b",
    textMuted: "#8d8577",
    accent: "#c4552b",
    accentTint: "#f6e3d9",
    sage: "#4f7a62",
    sageTint: "#e4efe8",
    gold: "#c99a2e",
    goldTint: "#f8efd8",
    ink: "#201d18",
  },
  clusterPalette: [
    "#4f7a62", // sage
    "#c4552b", // terracotta
    "#c99a2e", // gold
    "#5b6fb0", // slate indigo
    "#a0527a", // plum rose
    "#7c6548", // warm umber
    "#3d7480", // deep teal
    "#b8674b", // sienna
  ],
  fonts: {
    ui: '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    heading: '"Fraunces", Georgia, Cambria, "Times New Roman", serif',
  },
  radii: {
    card: "22px",
    tile: "16px",
    composer: "28px",
    pill: "999px",
  },
  shadows: {
    soft: "0 10px 30px -10px rgba(32, 29, 24, 0.08), 0 2px 6px rgba(32, 29, 24, 0.04)",
    elevated: "0 20px 44px -14px rgba(32, 29, 24, 0.14), 0 4px 12px rgba(32, 29, 24, 0.06)",
  },
  motion: {
    easing: "cubic-bezier(.2,.7,.2,1)",
    tabDurationMs: 450,
    staggerCardMs: 60,
    staggerMapNodeMs: 70,
  },
};

export function getClusterColor(clusterId = 0) {
  const idx = Math.abs(Number(clusterId) || 0) % THEME.clusterPalette.length;
  return THEME.clusterPalette[idx];
}
