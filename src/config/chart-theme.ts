/**
 * Central chart palette — maps to AddYatra semantic CSS variables at render time.
 */
export const chartColors = {
  primary: "var(--primary)",
  accent: "var(--accent)",
  muted: "var(--muted)",
  border: "var(--border)",
  foreground: "var(--foreground)",
  warning: "var(--warning)",
  danger: "var(--danger)",
  series: [
    "var(--primary)",
    "var(--accent)",
    "var(--warning)",
    "var(--danger)",
  ],
} as const;

export const chartMotion = {
  durationMs: 400,
} as const;
