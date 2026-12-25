"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/common/ui/button";
import {
  CUSTOM_RANGE_ID,
  dateRangePresets,
  isValidCustomRange,
  parseDateFilter,
} from "@/config/date-filters";
import { cn } from "@/lib/utils/cn";

export function DateRangeFilter() {
  const router = useRouter();
  const params = useSearchParams();
  const current = useMemo(() => parseDateFilter(params), [params]);
  const [from, setFrom] = useState(current.from ?? "");
  const [to, setTo] = useState(current.to ?? "");
  const [customError, setCustomError] = useState<string | null>(null);
  const [showCustom, setShowCustom] = useState(current.range === CUSTOM_RANGE_ID);

  function push(nextParams: URLSearchParams) {
    router.push(`?${nextParams.toString()}`);
  }

  function selectPreset(param: string) {
    const next = new URLSearchParams(params.toString());
    next.set("range", param);
    next.delete("from");
    next.delete("to");
    setShowCustom(false);
    setCustomError(null);
    push(next);
  }

  function applyCustom() {
    if (!isValidCustomRange(from, to)) {
      setCustomError("Choose a valid start and end date (end on or after start).");
      return;
    }
    const next = new URLSearchParams(params.toString());
    next.delete("range");
    next.set("from", from);
    next.set("to", to);
    setCustomError(null);
    setShowCustom(true);
    push(next);
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        {dateRangePresets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => selectPreset(preset.param)}
            className={cn(
              "rounded-md border px-3 py-1.5 text-sm transition",
              current.range === preset.param
                ? "border-transparent brand-gradient text-white"
                : "border-border bg-surface text-foreground hover:border-primary",
            )}
          >
            {preset.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setShowCustom((value) => !value)}
          className={cn(
            "rounded-md border px-3 py-1.5 text-sm transition",
            current.range === CUSTOM_RANGE_ID
              ? "border-transparent brand-gradient text-white"
              : "border-border bg-surface text-foreground hover:border-primary",
          )}
        >
          Custom
        </button>
      </div>

      {showCustom ? (
        <div className="flex flex-col gap-2 rounded-md border border-border bg-surface p-3 sm:flex-row sm:items-end">
          <label className="flex min-w-0 flex-1 flex-col gap-1 text-xs text-muted">
            From
            <input
              type="date"
              value={from}
              max={to || undefined}
              onChange={(event) => setFrom(event.target.value)}
              className="h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground"
            />
          </label>
          <label className="flex min-w-0 flex-1 flex-col gap-1 text-xs text-muted">
            To
            <input
              type="date"
              value={to}
              min={from || undefined}
              onChange={(event) => setTo(event.target.value)}
              className="h-10 rounded-md border border-border bg-background px-3 text-sm text-foreground"
            />
          </label>
          <Button type="button" size="md" onClick={applyCustom}>
            Apply
          </Button>
        </div>
      ) : null}

      {customError ? <p className="text-xs text-danger">{customError}</p> : null}
    </div>
  );
}
