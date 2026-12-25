import Link from "next/link";
import { PageContainer } from "@/components/common/layout/page-container";
import { SectionContainer } from "@/components/common/layout/section-container";
import { Button } from "@/components/common/ui/button";
import { typography } from "@/config/typography";
import { cn } from "@/lib/utils/cn";
import { finalCta } from "../../config/content";

export function FinalCta() {
  return (
    <SectionContainer className="py-14 sm:py-20">
      <PageContainer>
        <div className="relative overflow-hidden rounded-lg border border-border">
          <div className="brand-gradient absolute inset-0" aria-hidden />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 18% 20%, rgba(254,250,241,0.35), transparent 42%), radial-gradient(circle at 85% 70%, rgba(254,250,241,0.22), transparent 36%)",
            }}
            aria-hidden
          />
          <div className="relative px-6 py-12 text-center sm:px-10 sm:py-16">
            <h2 className={cn(typography.h2, "text-balance text-white")}>
              {finalCta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-white/90 sm:text-lg">
              {finalCta.description}
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Link href={finalCta.primaryCta.href}>
                <Button
                  size="lg"
                  className="w-full bg-[var(--primary-foreground)] text-primary hover:opacity-95 sm:w-auto"
                >
                  {finalCta.primaryCta.label}
                </Button>
              </Link>
              <Link href={finalCta.secondaryCta.href}>
                <Button
                  size="lg"
                  variant="secondary"
                  className="w-full border-[color-mix(in_srgb,var(--primary-foreground)_35%,transparent)] bg-transparent text-[var(--primary-foreground)] hover:bg-[color-mix(in_srgb,var(--primary-foreground)_12%,transparent)] sm:w-auto"
                >
                  {finalCta.secondaryCta.label}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </PageContainer>
    </SectionContainer>
  );
}
