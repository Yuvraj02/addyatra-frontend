import Link from "next/link";
import { PageContainer } from "@/components/common/layout/page-container";
import { SectionContainer } from "@/components/common/layout/section-container";
import { Badge } from "@/components/common/ui/badge";
import { Button } from "@/components/common/ui/button";
import { Card } from "@/components/common/ui/card";
import { typography } from "@/config/typography";
import { cn } from "@/lib/utils/cn";
import { planInclusions, pricingNote, pricingPlans } from "../../config/pricing";
import { SectionHeading } from "../section-heading";

export function PricingSection() {
  return (
    <SectionContainer
      id="pricing"
      className="scroll-mt-24 border-b border-border py-14 sm:py-20"
    >
      <PageContainer>
        <SectionHeading
          align="center"
          eyebrow="Pricing"
          title="Clear plans for local visibility"
          description="Two straightforward packages with the same verified inclusions. Choose the duration that fits your campaign."
          className="mx-auto"
        />

        <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
          {pricingPlans.map((plan) => (
            <Card
              key={plan.id}
              className={cn(
                "flex flex-col p-6 sm:p-7",
                plan.highlighted &&
                  "border-primary bg-surface-elevated shadow-md ring-1 ring-primary/25",
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className={typography.h3}>{plan.name}</h3>
                  <p className={cn(typography.small, "mt-2 text-muted")}>
                    {plan.description}
                  </p>
                </div>
                {plan.badge ? (
                  <Badge tone="primary" className="shrink-0 uppercase tracking-wide">
                    {plan.badge}
                  </Badge>
                ) : null}
              </div>

              <div className="mt-6 flex items-end gap-1">
                <span className="text-4xl font-semibold tracking-tight text-foreground">
                  {plan.priceLabel}
                </span>
                <span className="pb-1 text-sm text-muted">
                  {plan.durationLabel}
                </span>
              </div>

              <ul className="mt-6 space-y-3 border-t border-border pt-6">
                {planInclusions.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6">
                    <span
                      aria-hidden
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link href={plan.ctaHref} className="block">
                  <Button
                    className="w-full"
                    size="lg"
                    variant={plan.highlighted ? "primary" : "secondary"}
                  >
                    {plan.ctaLabel}
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>

        <p className={cn(typography.caption, "mx-auto mt-6 max-w-2xl text-center")}>
          {pricingNote}
        </p>
      </PageContainer>
    </SectionContainer>
  );
}
