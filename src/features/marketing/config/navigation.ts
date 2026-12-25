import type { MarketingNavItem } from "../types/marketing.types";

export const marketingNav: MarketingNavItem[] = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "how-it-works", label: "How It Works", href: "/#how-it-works" },
  { id: "services", label: "Services", href: "/#services" },
  { id: "routes", label: "Routes", href: "/#routes" },
  { id: "pricing", label: "Pricing", href: "/#pricing" },
  { id: "faqs", label: "FAQs", href: "/#faqs" },
];

export const authLinks = {
  login: { label: "Login", href: "/login" },
  getStarted: { label: "Get Started", href: "/register" },
} as const;

export const footerExplore = marketingNav;

export const footerAccount = [
  { id: "login", label: "Customer Login", href: "/login" },
  { id: "register", label: "Get Started", href: "/register" },
] as const;

export const footerLegal = [
  { id: "privacy", label: "Privacy Policy", href: "/privacy", placeholder: true },
  {
    id: "terms",
    label: "Terms and Conditions",
    href: "/terms",
    placeholder: true,
  },
] as const;
