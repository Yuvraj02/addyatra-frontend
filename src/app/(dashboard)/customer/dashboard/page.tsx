"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { ChartContainer, LineChart } from "@/components/common/charts";
import { ResponsiveContainer } from "@/components/common/layout/responsive-container";
import { Badge } from "@/components/common/ui/badge";
import { Card } from "@/components/common/ui/card";
import { chartColors } from "@/config/chart-theme";
import { typography } from "@/config/typography";
import {
  fetchCustomerSummary,
  type CustomerSummary,
} from "@/features/analytics/api/analytics.api";
import { DateRangeFilter } from "@/features/analytics/components/date-range-filter";
import { MetricCard } from "@/features/analytics/components/metric-card";
import { useAnalyticsFilter } from "@/features/analytics/hooks/use-analytics-filter";
import {
  formatChangePct,
  formatChartPeriod,
  formatTooltipPeriod,
} from "@/features/analytics/lib/chart-format";
import { getAccessToken } from "@/lib/auth/session";
import { formatINRFromPaise } from "@/lib/utils/money";

function CustomerDashboardContent() {
  const filter = useAnalyticsFilter();
  const [data, setData] = useState<CustomerSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const token = getAccessToken();
    if (!token) {
      queueMicrotask(() => {
        if (!cancelled) {
          setError("Sign in as CUSTOMER to view campaigns.");
          setLoading(false);
          setData(null);
        }
      });
      return () => {
        cancelled = true;
      };
    }

    queueMicrotask(() => {
      if (!cancelled) {
        setLoading(true);
        setError(null);
      }
    });

    fetchCustomerSummary(token, filter)
      .then((summary) => {
        if (!cancelled) {
          setData(summary);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setData(null);
          setError(err instanceof Error ? err.message : "Failed to load");
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [filter]);

  const retry = () => {
    const token = getAccessToken();
    if (!token) {
      setError("Sign in as CUSTOMER to view campaigns.");
      return;
    }
    setLoading(true);
    setError(null);
    fetchCustomerSummary(token, filter)
      .then((summary) => {
        setData(summary);
        setLoading(false);
      })
      .catch((err) => {
        setData(null);
        setError(err instanceof Error ? err.message : "Failed to load");
        setLoading(false);
      });
  };

  const spendSeries = useMemo(
    () =>
      (data?.spend_over_time ?? []).map((point) => ({
        label: formatChartPeriod(point.period, data?.interval ?? "day"),
        period: point.period,
        spend: point.amount_cents,
      })),
    [data],
  );

  const bookingSeries = useMemo(
    () =>
      (data?.bookings_over_time ?? []).map((point) => ({
        label: formatChartPeriod(point.period, data?.interval ?? "day"),
        period: point.period,
        total: point.total,
        completed: point.completed,
        active: point.active,
        pending: point.pending,
      })),
    [data],
  );

  const hasSpend = spendSeries.some((point) => point.spend > 0);
  const hasBookings = bookingSeries.some((point) => point.total > 0);
  const changeLabel = formatChangePct(data?.spend_change_pct);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className={typography.h2}>Customer dashboard</h1>
          <p className="mt-1 text-sm text-muted">
            Campaign spend and booking history for your account.
          </p>
        </div>
        <DateRangeFilter />
      </div>

      {error && !data ? <p className="text-sm text-danger">{error}</p> : null}

      <ResponsiveContainer>
        <MetricCard
          label="Campaign spend"
          value={data ? formatINRFromPaise(data.spend_cents) : "—"}
          hint="Realized payments only"
        />
        <MetricCard label="Active" value={String(data?.active_campaigns ?? 0)} />
        <MetricCard
          label="Upcoming"
          value={String(data?.upcoming_campaigns ?? 0)}
        />
        <MetricCard
          label="Completed"
          value={String(data?.completed_campaigns ?? 0)}
        />
      </ResponsiveContainer>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartContainer
          title="Campaign spending trend"
          description="Your advertising expenditure over the selected period."
          loading={loading}
          error={error && data ? error : null}
          empty={!loading && !error && !hasSpend}
          emptyMessage="No campaign spending recorded during this period."
          onRetry={retry}
          summary={
            data ? (
              <div>
                <p className="text-2xl font-semibold tracking-tight">
                  {formatINRFromPaise(data.spend_cents)}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {changeLabel ??
                    "No comparable previous-period spend to calculate change."}
                </p>
              </div>
            ) : null
          }
        >
          <LineChart
            data={spendSeries}
            xKey="label"
            yIsCurrency
            series={[{ key: "spend", label: "Spend", color: chartColors.primary }]}
            labelFormatter={(label) => {
              const point = spendSeries.find((item) => item.label === label);
              return point
                ? formatTooltipPeriod(point.period, data?.interval ?? "day")
                : label;
            }}
          />
        </ChartContainer>

        <ChartContainer
          title="Booking trend"
          description="Your bookings created during the selected period."
          loading={loading}
          error={error && data ? error : null}
          empty={!loading && !error && !hasBookings}
          emptyMessage="No bookings recorded during this period."
          onRetry={retry}
        >
          <LineChart
            data={bookingSeries}
            xKey="label"
            series={[
              { key: "total", label: "Total", color: chartColors.primary },
              { key: "completed", label: "Completed", color: chartColors.accent },
              { key: "active", label: "Active", color: chartColors.warning },
            ]}
            labelFormatter={(label) => {
              const point = bookingSeries.find((item) => item.label === label);
              return point
                ? formatTooltipPeriod(point.period, data?.interval ?? "day")
                : label;
            }}
          />
        </ChartContainer>
      </div>

      <Card>
        <h2 className={typography.h4}>Campaign duration</h2>
        <div className="mt-4 space-y-4">
          {!data || data.campaign_progress.length === 0 ? (
            <p className="text-sm text-muted">No campaigns in this range.</p>
          ) : (
            data.campaign_progress.slice(0, 8).map((campaign) => (
              <div key={campaign.id} className="space-y-2">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-medium capitalize">
                      {campaign.plan_type} campaign
                    </p>
                    <p className="text-xs text-muted">
                      {new Date(campaign.starts_at).toLocaleDateString("en-IN")} →{" "}
                      {new Date(campaign.ends_at).toLocaleDateString("en-IN")}
                      {" · "}
                      {campaign.remaining_days} days remaining
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge tone="primary">{campaign.status}</Badge>
                    <span className="text-sm font-medium">
                      {formatINRFromPaise(campaign.price_cents)}
                    </span>
                  </div>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-primary transition-[width] duration-300"
                    style={{
                      width: `${Math.max(0, Math.min(100, campaign.progress_pct))}%`,
                    }}
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </Card>

      <Card>
        <h2 className={typography.h4}>Booking history</h2>
        <div className="mt-4 divide-y divide-border">
          {!data || data.bookings.length === 0 ? (
            <p className="text-sm text-muted">No bookings in this range.</p>
          ) : (
            data.bookings.slice(0, 12).map((booking) => (
              <div
                key={booking.id}
                className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-medium capitalize">
                    {booking.plan_type}
                  </p>
                  <p className="text-xs text-muted">
                    {new Date(booking.starts_at).toLocaleDateString("en-IN")} →{" "}
                    {new Date(booking.ends_at).toLocaleDateString("en-IN")}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge tone="primary">{booking.status}</Badge>
                  <span className="text-sm font-medium">
                    {formatINRFromPaise(booking.price_cents)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
        {data ? (
          <p className="mt-4 text-xs text-muted">{data.tracking_metrics_note}</p>
        ) : null}
      </Card>
    </div>
  );
}

export default function CustomerDashboardPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
      <CustomerDashboardContent />
    </Suspense>
  );
}
