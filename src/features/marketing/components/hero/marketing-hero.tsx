import Image from "next/image";
import Link from "next/link";
import { PageContainer } from "@/components/common/layout/page-container";
import { Button } from "@/components/common/ui/button";
import { typography } from "@/config/typography";
import { cn } from "@/lib/utils/cn";
import { brand, heroContent } from "../../config/content";

export function MarketingHero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden border-b border-border"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src={heroContent.image.src}
          alt={heroContent.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_42%] sm:object-[70%_40%] lg:object-center"
        />
        <div className="marketing-hero-scrim absolute inset-0" aria-hidden />
      </div>

      <PageContainer className="relative flex min-h-[min(72vh,640px)] flex-col justify-end pb-12 pt-8 sm:min-h-[min(74vh,680px)] sm:justify-center sm:pb-20 sm:pt-16 lg:min-h-[640px]">
        <div className="marketing-hero-copy max-w-xl lg:max-w-2xl">
          <p
            className={cn(
              typography.label,
              "marketing-fade-up marketing-hero-eyebrow",
            )}
          >
            {heroContent.eyebrow}
          </p>
          <p className="marketing-fade-up mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            {brand.name}
          </p>
          <h1
            id="hero-heading"
            className={cn(
              typography.display,
              "marketing-fade-up-delay mt-3 text-balance !text-current",
            )}
          >
            {heroContent.title}
          </h1>
          <p
            className={cn(
              typography.lead,
              "marketing-fade-up-delay marketing-hero-lead mt-4 max-w-lg !text-current",
            )}
          >
            {heroContent.description}
          </p>
          <div className="marketing-fade-up-delay-2 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href={heroContent.primaryCta.href} className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto">
                {heroContent.primaryCta.label}
              </Button>
            </Link>
            <Link
              href={heroContent.secondaryCta.href}
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                variant="secondary"
                className="marketing-hero-secondary w-full sm:w-auto"
              >
                {heroContent.secondaryCta.label}
              </Button>
            </Link>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
