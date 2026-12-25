import { cn } from "@/lib/utils/cn";
import type { ResponsiveContainerProps } from "./responsive-container.types";

export function ResponsiveContainer({
  className,
  ...props
}: ResponsiveContainerProps) {
  return (
    <div
      className={cn(
        "grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3",
        className,
      )}
      {...props}
    />
  );
}
