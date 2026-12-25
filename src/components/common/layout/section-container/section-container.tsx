import { cn } from "@/lib/utils/cn";
import type { SectionContainerProps } from "./section-container.types";

export function SectionContainer({
  className,
  ...props
}: SectionContainerProps) {
  return <section className={cn("py-8 sm:py-10", className)} {...props} />;
}
