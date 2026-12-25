import Link from "next/link";
import { PageContainer } from "@/components/common/layout/page-container";
import { SectionContainer } from "@/components/common/layout/section-container";
import { Button } from "@/components/common/ui/button";
import { typography } from "@/config/typography";
import { cn } from "@/lib/utils/cn";
import { foundingBenefits, foundingOffer } from "../../config/content";
import { SectionHeading } from "../section-heading";

export function FoundingOffer() {
  if (!foundingOffer.enabled) {
    return null;
  }

  return (
    <SectionContainer className="border-b border-border py-14 sm:py-20">
      <PageContainer>
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <div className="border-b border-border bg-surface-elevated px-6 py-8 sm:px-10 sm:py-10">
            <SectionHeading
              eyebrow={foundingOffer.eyebrow}
              title={foundingOffer.title}
              description={foundingOffer.description}
            />
          </div>

          <div className="grid gap-0 lg:grid-cols-[1.45fr_0.85fr]">
            <ul className="grid gap-6 p-6 sm:grid-cols-2 sm:gap-8 sm:p-8">
              {foundingBenefits.map((benefit) => (
                <li key={benefit.id}>
                  <h3 className={typography.h4}>{benefit.title}</h3>
                  <p className={cn(typography.small, "mt-2 text-muted")}>
                    {benefit.description}
                  </p>
                </li>
              ))}
            </ul>

            <div className="flex flex-col justify-between gap-6 border-t border-border bg-surface-elevated p-6 lg:border-l lg:border-t-0 lg:p-8">
              <div>
                <p className={typography.label}>Limited pilot offer</p>
                <p className={cn(typography.body, "mt-3")}>
                  Available for the first 10 customers during the pilot phase.
                  Disable this section later via marketing configuration if the
                  offer ends.
                </p>
              </div>
              <Link href={foundingOffer.ctaHref}>
                <Button size="lg" className="w-full">
                  {foundingOffer.ctaLabel}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </PageContainer>
    </SectionContainer>
  );
}
