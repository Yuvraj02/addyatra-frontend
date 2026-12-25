import { PageContainer } from "@/components/common/layout/page-container";
import { SectionContainer } from "@/components/common/layout/section-container";
import { typography } from "@/config/typography";
import { cn } from "@/lib/utils/cn";
import { whyPoints } from "../../config/content";
import { SectionHeading } from "../section-heading";

export function WhyAddyatra() {
  return (
    <SectionContainer className="border-b border-border py-14 sm:py-20">
      <PageContainer>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <SectionHeading
            eyebrow="Why AddYatra"
            title="Advertising that travels with your audience"
            description="Mobile LED screens help your message reach more places than a single fixed panel, with flexible campaign lengths and digital creatives."
          />

          <ul className="grid gap-6 sm:grid-cols-2">
            {whyPoints.map((point, index) => (
              <li
                key={point.id}
                className={cn(
                  "sm:col-span-1",
                  index === whyPoints.length - 1 &&
                    whyPoints.length % 2 === 1 &&
                    "sm:col-span-2 lg:col-span-1",
                )}
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-sm font-semibold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className={typography.h4}>{point.title}</h3>
                    <p className={cn(typography.small, "mt-2 text-muted")}>
                      {point.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 grid overflow-hidden rounded-lg border border-border bg-surface md:grid-cols-2">
          <div className="border-b border-border p-6 md:border-b-0 md:border-r md:p-8">
            <p className={typography.label}>Fixed outdoor board</p>
            <p className={cn(typography.h4, "mt-3")}>One location</p>
            <p className={cn(typography.small, "mt-2 text-muted")}>
              Remains in a single place. Visibility depends on that site alone.
            </p>
          </div>
          <div className="bg-primary/10 p-6 md:p-8">
            <p className={cn(typography.label, "text-primary")}>
              AddYatra mobile LED
            </p>
            <p className={cn(typography.h4, "mt-3")}>Multiple corridors</p>
            <p className={cn(typography.small, "mt-2 text-muted")}>
              Moves through commercial areas so your brand appears across more of
              the city day.
            </p>
          </div>
        </div>
      </PageContainer>
    </SectionContainer>
  );
}
