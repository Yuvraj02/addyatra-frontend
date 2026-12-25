/**
 * Central typography scale. Prefer these helpers over ad-hoc text classes.
 */
export const typography = {
  display:
    "font-sans text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]",
  h1: "font-sans text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl",
  h2: "font-sans text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl",
  h3: "font-sans text-xl font-semibold text-[var(--foreground)] sm:text-2xl",
  h4: "font-sans text-lg font-medium text-[var(--foreground)]",
  body: "font-sans text-base leading-7 text-[var(--foreground)]",
  lead: "font-sans text-lg leading-8 text-[var(--muted-foreground)]",
  small: "font-sans text-sm leading-6 text-[var(--foreground)]",
  label:
    "font-sans text-xs font-medium uppercase tracking-[0.12em] text-[var(--muted-foreground)]",
  caption: "font-sans text-xs text-[var(--muted)]",
} as const;
