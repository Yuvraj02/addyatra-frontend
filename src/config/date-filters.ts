export type DateRangePreset = {
  id: string;
  label: string;
  param: string;
};

export const DEFAULT_DATE_RANGE = "30d";

export const dateRangePresets: DateRangePreset[] = [
  { id: "7d", label: "Last 7 days", param: "7d" },
  { id: "14d", label: "Last 14 days", param: "14d" },
  { id: "30d", label: "Last 30 days", param: "30d" },
  { id: "3m", label: "Last 3 months", param: "3m" },
  { id: "6m", label: "Last 6 months", param: "6m" },
  { id: "1y", label: "Last 1 year", param: "1y" },
];

export const CUSTOM_RANGE_ID = "custom";

export type DateFilterState = {
  range: string;
  from?: string;
  to?: string;
};

export function parseDateFilter(
  params: URLSearchParams | { get(name: string): string | null },
): DateFilterState {
  const from = params.get("from") ?? undefined;
  const to = params.get("to") ?? undefined;
  if (from && to) {
    return { range: CUSTOM_RANGE_ID, from, to };
  }
  return { range: params.get("range") ?? DEFAULT_DATE_RANGE };
}

export function buildAnalyticsQuery(filter: DateFilterState): string {
  const query = new URLSearchParams();
  if (filter.range === CUSTOM_RANGE_ID && filter.from && filter.to) {
    query.set("from", filter.from);
    query.set("to", filter.to);
  } else {
    query.set("range", filter.range || DEFAULT_DATE_RANGE);
  }
  return query.toString();
}

export function isValidDateInput(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime());
}

export function isValidCustomRange(from: string, to: string): boolean {
  if (!isValidDateInput(from) || !isValidDateInput(to)) {
    return false;
  }
  return from <= to;
}
