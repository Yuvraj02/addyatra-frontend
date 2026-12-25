import Image from "next/image";
import { PageContainer } from "@/components/common/layout/page-container";
import { SectionContainer } from "@/components/common/layout/section-container";
import { typography } from "@/config/typography";
import { cn } from "@/lib/utils/cn";
import { services } from "../../config/content";
import { SectionHeading } from "../section-heading";

export function ServicesSection() {
  return (
    <SectionContainer
      id="services"
      className="scroll-mt-24 border-b border-border bg-surface py-14 sm:py-20"
    >
      <PageContainer>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Our services"
              title="Advertising built for movement"
              description="Practical services that help local businesses put clear, memorable creatives on the road."
            />
            <div className="relative mt-8 hidden overflow-hidden rounded-lg border border-border lg:block">
              <Image
                src="/images/marketing/led-screen-detail.jpg"
                alt="Close-up of an LED advertising screen mounted on a vehicle"
                width={880}
                height={660}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {services.map((service) => (
              <li
                key={service.id}
                className="rounded-lg border border-border bg-card p-4 sm:rounded-none sm:border-x-0 sm:border-b-0 sm:border-t sm:bg-transparent sm:px-0 sm:pb-0 sm:pt-5"
              >
                <h3 className={typography.h4}>{service.title}</h3>
                <p className={cn(typography.small, "mt-2 text-muted")}>
                  {service.description}
                </p>
                {service.note ? (
                  <p className="mt-3 text-xs font-medium text-primary">
                    {service.note}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </SectionContainer>
  );
}
