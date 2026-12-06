/**
 * Central design tokens for StudyBuddy's Charcoal & Sand theme.
 */
export const THEME = {
  colors: {
    bg: "#161719",
    panel: "#1f2024",
    sunken: "#111214",
    border: "#2f3137",
    text: "#f2ece1",
    textSecondary: "#bdb4a4",
    textMuted: "#878073",
    accent: "#d6b88d",
    accentTint: "#2e2820",
    sage: "#6fa388",
    sageTint: "#1c2a23",
    gold: "#d9a84e",
    goldTint: "#2e271b",
    coral: "#d47459",
    coralTint: "#301f1b",
    ink: "#f2ece1",
  },
  clusterPalette: [
    "#d6b88d", // warm sand
    "#6fa388", // sage
    "#d47459", // desert terracotta
    "#7b8ec8", // slate blue
    "#c2879e", // dusty rose
    "#d9a84e", // ochre gold
    "#6aa8b3", // mineral teal
    "#a89882", // limestone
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
    soft: "0 12px 34px -10px rgba(0, 0, 0, 0.55), 0 2px 8px rgba(0, 0, 0, 0.35)",
    elevated: "0 24px 56px -14px rgba(0, 0, 0, 0.72), 0 6px 18px rgba(0, 0, 0, 0.45)",
  },
  motion: {
    easing: "cubic-bezier(.2,.7,.2,1)",
    tabDurationMs: 450,
    staggerCardMs: 60,
    staggerMapNodeMs: 70,
  },
};

export const UPLOAD_LIMITS = {
  maxFileSizeMB: 10,
  maxFilesPerUser: 15,
  maxBatchFiles: 3,
  acceptedExtensions: [".pdf", ".md", ".txt"],
};

export function getClusterColor(clusterId = 0) {
  const idx = Math.abs(Number(clusterId) || 0) % THEME.clusterPalette.length;
  return THEME.clusterPalette[idx];
}
