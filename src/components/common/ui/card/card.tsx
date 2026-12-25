import { cn } from "@/lib/utils/cn";
import type { CardProps } from "./card.types";

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-card p-5 shadow-sm",
        className,
      )}
      {...props}
    />
  );
}
