import type {
  ContactInfo,
  FaqItem,
  FoundingBenefit,
  HowItWorksStep,
  MarketingHighlight,
  MarketingService,
  RouteLocation,
  WhyPoint,
} from "../types/marketing.types";

export const brand = {
  name: "AddYatra",
  tagline: "Moving digital advertising across Bhopal",
  shortDescription:
    "Moving digital advertising that helps businesses connect with audiences across Bhopal.",
} as const;

export const contact: ContactInfo = {
  phoneDisplay: "+91 99931 88866",
  phoneHref: "tel:+919993188866",
  email: "Addyatrabpl@gmail.com",
  emailHref: "mailto:Addyatrabpl@gmail.com",
};

export const heroContent = {
  eyebrow: "Mobile LED Advertising · Bhopal",
  title: "Take your brand beyond the billboard.",
  description:
    "Put your business in motion with digital LED advertising across Bhopal. Reach customers where they live, shop and spend their time.",
  primaryCta: { label: "Explore Advertising Plans", href: "/#pricing" },
  secondaryCta: { label: "How It Works", href: "/#how-it-works" },
  image: {
    src: "/images/marketing/hero-led-vehicle.jpg",
    alt: "Commercial vehicle with a large LED advertising screen driving through an urban street",
  },
} as const;

export const trustHighlights: MarketingHighlight[] = [
  { id: "vehicles", value: "3", label: "Advertising vehicles" },
  { id: "screens", value: "6", label: "LED screens" },
  { id: "size", value: "6 × 4 ft", label: "Screen dimensions" },
  { id: "slots", value: "10", label: "Slots in the loop" },
  { id: "hours", value: "10 hrs", label: "Daily running time" },
  { id: "city", value: "Bhopal", label: "Major commercial areas" },
];

export const howItWorksSteps: HowItWorksStep[] = [
  {
    id: "plan",
    step: 1,
    title: "Choose Your Plan",
    description: "Select a weekly or monthly advertising package.",
  },
  {
    id: "route",
    step: 2,
    title: "Select Your Route",
    description: "Choose the locations where you want your advertisement to run.",
  },
  {
    id: "creative",
    step: 3,
    title: "Upload Your Creative",
    description: "Submit your image or video advertisement.",
  },
  {
    id: "live",
    step: 4,
    title: "Go Live",
    description:
      "Once your campaign is approved and scheduled, your advertisement starts running.",
  },
];

export const services: MarketingService[] = [
  {
    id: "mobile-led",
    title: "Mobile LED Advertising",
    description:
      "Put your brand on LED screens mounted on moving vehicles so your message travels with the city.",
  },
  {
    id: "route-based",
    title: "Route-Based Advertising",
    description:
      "Focus coverage on selected commercial locations and high-traffic areas across Bhopal.",
  },
  {
    id: "formats",
    title: "Video and Image Advertising",
    description:
      "Run video or static creatives designed for bright, high-visibility LED screens.",
  },
  {
    id: "management",
    title: "Campaign Management",
    description:
      "Keep booking details, creative submissions and campaign information organised in one place.",
  },
  {
    id: "proof",
    title: "Campaign Proof",
    description:
      "See your advertisement on the road with weekly photo and video proof.",
    note: "Included with the founding client offer for the first 10 customers.",
  },
];

export const whyPoints: WhyPoint[] = [
  {
    id: "mobility",
    title: "Mobility",
    description:
      "Your advertisement moves through different areas instead of staying fixed in one place.",
  },
  {
    id: "local",
    title: "Local visibility",
    description:
      "Reach people across important commercial corridors and neighbourhood destinations.",
  },
  {
    id: "digital",
    title: "Digital creatives",
    description: "Use video and image formats built for LED screens.",
  },
  {
    id: "duration",
    title: "Flexible duration",
    description: "Choose weekly or monthly campaigns based on your goals.",
  },
  {
    id: "screens",
    title: "Multiple screens",
    description:
      "Advertise across six LED screens mounted on three vehicles.",
  },
];

export const routeLocations: RouteLocation[] = [
  {
    id: "hoshangabad",
    name: "Hoshangabad Road",
    detail: "A major commercial corridor with steady daytime traffic.",
  },
  {
    id: "kolar",
    name: "Kolar Road",
    detail: "Dense retail and neighbourhood activity across the day.",
  },
  {
    id: "mp-nagar",
    name: "M.P. Nagar",
    detail: "A central business and shopping destination in Bhopal.",
  },
  {
    id: "hotspots",
    name: "Other commercial hotspots",
    detail: "Additional high-visibility areas covered on selected plans.",
  },
];

export const routeCoverageNote =
  "Actual campaign route availability depends on the selected advertising plan and operational schedule. This map is illustrative and does not show live vehicle tracking.";

export const foundingOffer = {
  enabled: true,
  eyebrow: "Founding client offer",
  title: "Be among the first brands to move with AddYatra.",
  description:
    "A limited opportunity for the first 10 customers joining AddYatra during the pilot phase.",
  ctaLabel: "Get Started",
  ctaHref: "/register",
} as const;

export const foundingBenefits: FoundingBenefit[] = [
  {
    id: "proof",
    title: "Weekly campaign proof",
    description:
      "Receive weekly photo and video proof of your advertisements on the road.",
  },
  {
    id: "rate-lock",
    title: "Six-month rate lock",
    description: "Keep your advertising rate locked for six months.",
  },
  {
    id: "category",
    title: "Category protection",
    description:
      "Limited advertisements per business category during the founding period.",
  },
  {
    id: "weekly-change",
    title: "Weekly creative changes",
    description:
      "Update your advertisement every week throughout the pilot.",
  },
  {
    id: "bonus-week",
    title: "Bonus week",
    description:
      "Get one additional free week when you book two months.",
  },
];

export const faqs: FaqItem[] = [
  {
    id: "what-is",
    question: "What is mobile LED advertising?",
    answer:
      "Mobile LED advertising displays your creative on digital screens mounted on moving vehicles. Instead of staying in one fixed location, your message travels through commercial areas and neighbourhoods across the city.",
  },
  {
    id: "how-works",
    question: "How does AddYatra work?",
    answer:
      "You choose a weekly or monthly plan, select route coverage, upload your advertisement, and once the campaign is approved and scheduled, it runs on AddYatra’s LED screens across the fleet.",
  },
  {
    id: "areas",
    question: "Which areas of Bhopal are covered?",
    answer:
      "Current coverage focuses on major commercial areas including Hoshangabad Road, Kolar Road, M.P. Nagar and other important hotspots. Exact routes depend on the plan and operational schedule.",
  },
  {
    id: "plans",
    question: "What is the difference between weekly and monthly plans?",
    answer:
      "Both plans include the same verified package inclusions. The weekly plan is suited to short campaigns and launches. The monthly plan is designed for consistent visibility across Bhopal.",
  },
  {
    id: "formats",
    question: "What type of advertisement can I upload?",
    answer:
      "You can submit image or video creatives designed for LED screens. Final creative specifications will be confirmed during campaign setup.",
  },
  {
    id: "length",
    question: "How long can my advertisement be?",
    answer:
      "Each plan includes one 20–30 second advertisement within a 10-slot repeating loop.",
  },
  {
    id: "screens",
    question: "How many screens will display my advertisement?",
    answer:
      "Campaigns run across six LED screens mounted on three advertising vehicles, subject to operational scheduling.",
  },
  {
    id: "start",
    question: "When does my campaign start?",
    answer:
      "Campaigns begin after your booking is confirmed, your creative is approved, and a schedule slot is available. Timing can vary based on demand and operational readiness.",
  },
  {
    id: "change",
    question: "Can I change my advertisement during a campaign?",
    answer:
      "Founding clients can change their advertisement every week during the pilot. Broader change policies for standard campaigns will be confirmed at the time of booking.",
  },
  {
    id: "contact",
    question: "How can I contact AddYatra?",
    answer:
      "Call +91 99931 88866 or email Addyatrabpl@gmail.com. You can also create an account to get started online.",
  },
];

export const finalCta = {
  title: "Ready to put your brand in motion?",
  description:
    "Choose your advertising plan and bring your business to the streets of Bhopal.",
  primaryCta: { label: "Explore Plans", href: "/#pricing" },
  secondaryCta: { label: "Contact Us", href: contact.phoneHref },
} as const;

export const seo = {
  title: "AddYatra | Mobile LED Advertising in Bhopal",
  description:
    "Advertise on moving LED screens across Bhopal. Weekly and monthly mobile advertising plans with route-based coverage on six screens.",
  ogImage: "/images/marketing/hero-led-vehicle.jpg",
} as const;
