"use client";

import { useId, useState } from "react";
import { PageContainer } from "@/components/common/layout/page-container";
import { SectionContainer } from "@/components/common/layout/section-container";
import { typography } from "@/config/typography";
import { cn } from "@/lib/utils/cn";
import { faqs } from "../../config/content";
import { SectionHeading } from "../section-heading";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const baseId = useId();

  return (
    <SectionContainer
      id="faqs"
      className="scroll-mt-24 border-b border-border bg-surface py-14 sm:py-20"
    >
      <PageContainer>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <SectionHeading
            eyebrow="FAQs"
            title="Answers before you start"
            description="Clear guidance on how mobile LED advertising works with AddYatra in Bhopal."
          />

          <div className="divide-y divide-border border-y border-border">
            {faqs.map((item) => {
              const panelId = `${baseId}-${item.id}-panel`;
              const buttonId = `${baseId}-${item.id}-button`;
              const isOpen = openId === item.id;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      className="flex w-full items-center justify-between gap-4 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setOpenId((current) =>
                          current === item.id ? null : item.id,
                        )
                      }
                    >
                      <span className={cn(typography.h4, "pr-2")}>
                        {item.question}
                      </span>
                      <span
                        aria-hidden
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-lg leading-none text-primary transition-transform",
                          isOpen && "rotate-45 bg-surface-elevated",
                        )}
                      >
                        +
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="pb-5"
                  >
                    <p className={cn(typography.small, "max-w-2xl text-muted")}>
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </PageContainer>
    </SectionContainer>
  );
}
