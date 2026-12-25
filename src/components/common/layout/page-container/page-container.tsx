import { cn } from "@/lib/utils/cn";
import type { PageContainerProps } from "./page-container.types";

export function PageContainer({ className, ...props }: PageContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}
      {...props}
    />
  );
}
