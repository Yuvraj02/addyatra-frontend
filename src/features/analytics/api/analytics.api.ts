import {
  buildAnalyticsQuery,
  type DateFilterState,
} from "@/config/date-filters";
import { apiClient, endpoints } from "@/lib/api/client";

export type TimeAmountPoint = {
  period: string;
  amount_cents: number;
};

export type BookingSeriesPoint = {
  period: string;
  total: number;
  completed: number;
  active: number;
  pending: number;
};

export type UtilizationSeriesPoint = {
  period: string;
  occupied: number;
  vehicles_total: number;
  utilization_pct: number;
};

export type NamedAmount = {
  id: string;
  name: string;
  amount_cents: number;
};

export type OwnerSummary = {
  from: string;
  to: string;
  interval: string;
  revenue_cents: number;
  previous_revenue_cents: number;
  revenue_change_pct: number | null;
  currency: string;
  bookings_by_status: { status: string; count: number }[];
  revenue_over_time: TimeAmountPoint[];
  bookings_over_time: BookingSeriesPoint[];
  utilization_over_time: UtilizationSeriesPoint[];
  utilization_available: boolean;
  revenue_by_business: NamedAmount[];
  revenue_by_route: NamedAmount[];
  revenue_by_vehicle: NamedAmount[];
  vehicles_total: number;
  vehicles_by_status: Record<string, number>;
  occupied_vehicles_now: number;
  tracking_metrics_note: string;
};

export type CampaignProgress = {
  id: string;
  status: string;
  plan_type: string;
  price_cents: number;
  starts_at: string;
  ends_at: string;
  progress_pct: number;
  remaining_days: number;
  duration_days: number;
};

export type CustomerSummary = {
  from: string;
  to: string;
  interval: string;
  spend_cents: number;
  previous_spend_cents: number;
  spend_change_pct: number | null;
  currency: string;
  bookings_by_status: { status: string; count: number }[];
  active_campaigns: number;
  upcoming_campaigns: number;
  completed_campaigns: number;
  spend_over_time: TimeAmountPoint[];
  bookings_over_time: BookingSeriesPoint[];
  bookings: Array<{
    id: string;
    status: string;
    starts_at: string;
    ends_at: string;
    price_cents: number;
    plan_type: string;
  }>;
  campaign_progress: CampaignProgress[];
  tracking_metrics_note: string;
};

export function fetchOwnerSummary(token: string, filter: DateFilterState) {
  const url = `${endpoints.analytics.ownerSummary}?${buildAnalyticsQuery(filter)}`;
  return apiClient<OwnerSummary>(url, {}, token);
}

export function fetchCustomerSummary(token: string, filter: DateFilterState) {
  const url = `${endpoints.analytics.customerSummary}?${buildAnalyticsQuery(filter)}`;
  return apiClient<CustomerSummary>(url, {}, token);
}
