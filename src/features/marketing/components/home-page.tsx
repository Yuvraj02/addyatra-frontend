import { FinalCta } from "./cta/final-cta";
import { FaqSection } from "./faq/faq-section";
import { MarketingFooter } from "./footer/marketing-footer";
import { FoundingOffer } from "./founding-offer/founding-offer";
import { MarketingHero } from "./hero/marketing-hero";
import { HowItWorks } from "./how-it-works/how-it-works";
import { MarketingNavbar } from "./navbar/marketing-navbar";
import { PricingSection } from "./pricing/pricing-section";
import { RouteCoverage } from "./route-coverage/route-coverage";
import { ServicesSection } from "./services/services-section";
import { TrustHighlights } from "./trust-highlights/trust-highlights";
import { WhyAddyatra } from "./why-addyatra/why-addyatra";

export function MarketingHomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <MarketingNavbar />
      <main>
        <MarketingHero />
        <TrustHighlights />
        <HowItWorks />
        <ServicesSection />
        <WhyAddyatra />
        <RouteCoverage />
        <PricingSection />
        <FoundingOffer />
        <FaqSection />
        <FinalCta />
      </main>
      <MarketingFooter />
    </div>
  );
}
