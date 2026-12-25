import type { ReactNode } from "react";
import { Card } from "@/components/common/ui/card";
import { Button } from "@/components/common/ui/button";
import { typography } from "@/config/typography";
import { cn } from "@/lib/utils/cn";

type ChartContainerProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  summary?: ReactNode;
  loading?: boolean;
  error?: string | null;
  empty?: boolean;
  emptyMessage?: string;
  onRetry?: () => void;
  className?: string;
  children: ReactNode;
};

export function ChartContainer({
  title,
  description,
  action,
  summary,
  loading,
  error,
  empty,
  emptyMessage = "No data recorded during this period.",
  onRetry,
  className,
  children,
}: ChartContainerProps) {
  return (
    <Card className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2 className={typography.h4}>{title}</h2>
          {description ? (
            <p className="mt-1 text-sm text-muted">{description}</p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>

      {summary}

      <div className="relative min-h-[240px]">
        {loading ? (
          <div
            className="absolute inset-0 z-10 animate-pulse rounded-md bg-surface-elevated/70"
            aria-hidden
          />
        ) : null}

        {error ? (
          <div className="flex min-h-[240px] flex-col items-start justify-center gap-3">
            <p className="text-sm text-danger">{error}</p>
            {onRetry ? (
              <Button type="button" variant="secondary" size="sm" onClick={onRetry}>
                Retry
              </Button>
            ) : null}
          </div>
        ) : null}

        {!error && empty && !loading ? (
          <div className="flex min-h-[240px] items-center">
            <p className="text-sm text-muted">{emptyMessage}</p>
          </div>
        ) : null}

        {!error && !empty ? children : null}
      </div>
    </Card>
  );
}
