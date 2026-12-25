/**
 * AddYatra visual identity — centralized semantic tokens.
 * Runtime colors live in CSS variables (light + .dark).
 */
export const colors = {
  light: {
    primary: "#0C52A5",
    primaryHover: "#0A458A",
    green: "#0BA66B",
    background: "#FEFAF1",
    surface: "#FFFFFF",
    surfaceElevated: "#FFFFFF",
    foreground: "#231F20",
    muted: "#9B9D9F",
    border: "#E4E0D8",
    success: "#0BA66B",
    warning: "#C9842A",
    danger: "#C0392B",
    accent: "#0BA66B",
    secondary: "#0C52A5",
  },
  dark: {
    primary: "#3284D8",
    primaryHover: "#4A96E0",
    green: "#19B77A",
    background: "#101820",
    surface: "#18232D",
    surfaceElevated: "#202E3A",
    foreground: "#F5F7FA",
    muted: "#82909D",
    border: "#344452",
    success: "#19B77A",
    warning: "#D9A04A",
    danger: "#E05B52",
    accent: "#19B77A",
    secondary: "#3284D8",
  },
} as const;

export const theme = {
  background: "bg-[var(--background)]",
  foreground: "text-[var(--foreground)]",
  surface: "bg-[var(--surface)]",
  surfaceElevated: "bg-[var(--surface-elevated)]",
  card: "bg-[var(--card-background)]",
  navigation: "bg-[var(--navigation-background)]",
  footer: "bg-[var(--footer-background)]",
  muted: "text-[var(--muted)]",
  border: "border-[var(--border)]",
  primary: "bg-[var(--primary)] text-[var(--primary-foreground)]",
  primaryText: "text-[var(--primary)]",
  accent: "bg-[var(--accent)] text-[var(--accent-foreground)]",
  accentText: "text-[var(--accent)]",
  success: "text-[var(--success)]",
  warning: "text-[var(--warning)]",
  danger: "text-[var(--danger)]",
  brandGradient: "bg-[image:var(--brand-gradient)]",
} as const;
