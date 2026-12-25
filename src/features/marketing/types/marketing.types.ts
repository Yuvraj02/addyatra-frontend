export type MarketingNavItem = {
  id: string;
  label: string;
  href: string;
};

export type MarketingHighlight = {
  id: string;
  value: string;
  label: string;
};

export type HowItWorksStep = {
  id: string;
  step: number;
  title: string;
  description: string;
};

export type MarketingService = {
  id: string;
  title: string;
  description: string;
  note?: string;
};

export type WhyPoint = {
  id: string;
  title: string;
  description: string;
};

export type RouteLocation = {
  id: string;
  name: string;
  detail: string;
};

export type PricingInclusion = string;

export type PricingPlan = {
  id: string;
  name: string;
  priceLabel: string;
  durationLabel: string;
  description: string;
  highlighted?: boolean;
  badge?: string;
  ctaLabel: string;
  ctaHref: string;
};

export type FoundingBenefit = {
  id: string;
  title: string;
  description: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type ContactInfo = {
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  emailHref: string;
};
