export function formatChartPeriod(period: string, interval: string) {
  const date = new Date(period);
  if (Number.isNaN(date.getTime())) {
    return period;
  }
  if (interval === "month") {
    return date.toLocaleDateString("en-IN", {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
  }
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

export function formatTooltipPeriod(period: string, interval: string) {
  const date = new Date(period);
  if (Number.isNaN(date.getTime())) {
    return period;
  }
  if (interval === "month") {
    return date.toLocaleDateString("en-IN", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  }
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatChangePct(value: number | null | undefined) {
  if (value == null || Number.isNaN(value)) {
    return null;
  }
  const rounded = Math.round(value * 10) / 10;
  const sign = rounded > 0 ? "+" : "";
  return `${sign}${rounded}% vs previous period`;
}
