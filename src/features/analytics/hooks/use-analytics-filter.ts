"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { parseDateFilter, type DateFilterState } from "@/config/date-filters";

export function useAnalyticsFilter(): DateFilterState {
  const params = useSearchParams();
  return useMemo(() => parseDateFilter(params), [params]);
}
