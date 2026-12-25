import type { BadgeTone } from "@/components/common/ui/badge/badge.types";

export function statusTone(status: string): BadgeTone {
  switch (status) {
    case "active":
    case "approved":
    case "completed":
    case "succeeded":
      return "success";
    case "pending":
    case "confirmed":
    case "draft":
    case "maintenance":
      return "warning";
    case "inactive":
    case "cancelled":
    case "rejected":
    case "failed":
      return "danger";
    default:
      return "neutral";
  }
}

export function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(date);
}
