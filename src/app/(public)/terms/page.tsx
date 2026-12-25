import Link from "next/link";
import { PageContainer } from "@/components/common/layout/page-container";
import { SectionContainer } from "@/components/common/layout/section-container";
import { Button } from "@/components/common/ui/button";
import { typography } from "@/config/typography";
import { cn } from "@/lib/utils/cn";
import { BrandMark } from "@/features/marketing/components/brand-mark";
import { MarketingFooter } from "@/features/marketing/components/footer/marketing-footer";

export const metadata = {
  title: "Terms and Conditions",
  description: "Terms and conditions placeholder for AddYatra.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-surface">
        <PageContainer className="flex h-16 items-center">
          <BrandMark />
        </PageContainer>
      </header>
      <SectionContainer className="py-16">
        <PageContainer className="max-w-2xl">
          <p className={typography.label}>Legal</p>
          <h1 className={cn(typography.h1, "mt-3")}>Terms and Conditions</h1>
          <p className={cn(typography.lead, "mt-4")}>
            This page is a placeholder. Terms of service will be published once
            final legal language is confirmed.
          </p>
          <div className="mt-8">
            <Link href="/">
              <Button variant="secondary">Back to home</Button>
            </Link>
          </div>
        </PageContainer>
      </SectionContainer>
      <MarketingFooter />
    </div>
  );
}
