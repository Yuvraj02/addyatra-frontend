import { PageContainer } from "@/components/common/layout/page-container";
import { SectionContainer } from "@/components/common/layout/section-container";
import { typography } from "@/config/typography";
import { cn } from "@/lib/utils/cn";
import { trustHighlights } from "../../config/content";

export function TrustHighlights() {
  return (
    <SectionContainer className="border-b border-border bg-surface py-8 sm:py-10">
      <PageContainer>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-6 lg:gap-y-6">
          {trustHighlights.map((item) => (
            <li key={item.id} className="min-w-0">
              <p className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
                {item.value}
              </p>
              <p
                className={cn(
                  typography.caption,
                  "mt-1.5 text-sm leading-5 text-muted",
                )}
              >
                {item.label}
              </p>
            </li>
          ))}
        </ul>
      </PageContainer>
    </SectionContainer>
  );
}
