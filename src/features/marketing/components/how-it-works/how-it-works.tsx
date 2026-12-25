import { PageContainer } from "@/components/common/layout/page-container";
import { SectionContainer } from "@/components/common/layout/section-container";
import { typography } from "@/config/typography";
import { cn } from "@/lib/utils/cn";
import { howItWorksSteps } from "../../config/content";
import { SectionHeading } from "../section-heading";

export function HowItWorks() {
  return (
    <SectionContainer
      id="how-it-works"
      className="scroll-mt-24 border-b border-border py-14 sm:py-20"
    >
      <PageContainer>
        <SectionHeading
          eyebrow="How it works"
          title="From plan to on-road in four steps"
          description="A straightforward path from selecting a package to seeing your advertisement move through Bhopal."
        />

        <ol className="mt-10 grid gap-7 lg:grid-cols-4 lg:gap-0">
          {howItWorksSteps.map((step, index) => (
            <li
              key={step.id}
              className={cn(
                "relative flex gap-4 rounded-lg border border-border bg-card p-4 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:flex-col lg:gap-5 lg:px-5",
                index > 0 && "lg:border-l lg:border-border",
              )}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">
                {step.step}
              </div>
              <div>
                <h3 className={typography.h4}>{step.title}</h3>
                <p className={cn(typography.small, "mt-2 text-muted")}>
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </PageContainer>
    </SectionContainer>
  );
}
