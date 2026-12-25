import type { Metadata } from "next";
import { seo } from "@/features/marketing/config/content";
import { MarketingHomePage } from "@/features/marketing/components/home-page";

export const metadata: Metadata = {
  title: {
    absolute: seo.title,
  },
  description: seo.description,
  openGraph: {
    title: seo.title,
    description: seo.description,
    type: "website",
    images: [
      {
        url: seo.ogImage,
        width: 1280,
        height: 720,
        alt: "AddYatra mobile LED advertising",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [seo.ogImage],
  },
};

export default function HomePage() {
  return <MarketingHomePage />;
}
