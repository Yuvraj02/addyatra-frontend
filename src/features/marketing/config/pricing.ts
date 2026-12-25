import type { PricingInclusion, PricingPlan } from "../types/marketing.types";

/** Shared inclusions for every current advertising package. */
export const planInclusions: PricingInclusion[] = [
  "One 20–30 second advertisement",
  "A 10-slot repeating advertisement loop",
  "Six LED screens across three vehicles",
  "Ten hours of daily running time",
  "Coverage across major Bhopal commercial areas",
];

export const pricingPlans: PricingPlan[] = [
  {
    id: "weekly",
    name: "Weekly Plan",
    priceLabel: "₹7,000",
    durationLabel: "/ week",
    description:
      "A flexible option for businesses testing mobile advertising, promoting a launch, or running a short campaign.",
    ctaLabel: "Choose Weekly",
    ctaHref: "/register",
  },
  {
    id: "monthly",
    name: "Monthly Plan",
    priceLabel: "₹30,000",
    durationLabel: "/ month",
    description:
      "For businesses looking for consistent brand visibility across Bhopal.",
    highlighted: true,
    badge: "Best Value",
    ctaLabel: "Choose Monthly",
    ctaHref: "/register",
  },
];

export const pricingNote =
  "Pricing shown as listed. Taxes, if applicable, will be confirmed during booking.";
