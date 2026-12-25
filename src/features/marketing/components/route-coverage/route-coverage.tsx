import { PageContainer } from "@/components/common/layout/page-container";
import { SectionContainer } from "@/components/common/layout/section-container";
import { typography } from "@/config/typography";
import { cn } from "@/lib/utils/cn";
import { routeCoverageNote, routeLocations } from "../../config/content";
import { SectionHeading } from "../section-heading";
import { RouteMap } from "./route-map";

export function RouteCoverage() {
  return (
    <SectionContainer
      id="routes"
      className="scroll-mt-24 border-b border-border bg-surface py-14 sm:py-20"
    >
      <PageContainer>
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Route coverage"
              title="Present where Bhopal spends its day"
              description="Focus your campaign on established commercial corridors and neighbourhood destinations."
            />

            <ul className="mt-8 space-y-5">
              {routeLocations.map((location) => (
                <li key={location.id} className="border-l-2 border-primary pl-4">
                  <h3 className={typography.h4}>{location.name}</h3>
                  <p className={cn(typography.small, "mt-1 text-muted")}>
                    {location.detail}
                  </p>
                </li>
              ))}
            </ul>

            <p className={cn(typography.caption, "mt-8 max-w-md leading-5")}>
              {routeCoverageNote}
            </p>
          </div>

          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <RouteMap />
          </div>
        </div>
      </PageContainer>
    </SectionContainer>
  );
}
