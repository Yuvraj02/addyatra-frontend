"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ChartContainer, LineChart } from "@/components/common/charts";
import { ResponsiveContainer } from "@/components/common/layout/responsive-container";
import { Button } from "@/components/common/ui/button";
import { Card } from "@/components/common/ui/card";
import { chartColors } from "@/config/chart-theme";
import { typography } from "@/config/typography";
import {
  fetchOwnerSummary,
  type OwnerSummary,
} from "@/features/analytics/api/analytics.api";
import { DateRangeFilter } from "@/features/analytics/components/date-range-filter";
import { MetricCard } from "@/features/analytics/components/metric-card";
import { RankedAmountList } from "@/features/analytics/components/ranked-amount-list";
import { useAnalyticsFilter } from "@/features/analytics/hooks/use-analytics-filter";
import {
  formatChangePct,
  formatChartPeriod,
  formatTooltipPeriod,
} from "@/features/analytics/lib/chart-format";
import { clearSession, getAccessToken } from "@/lib/auth/session";
import { formatINRFromPaise } from "@/lib/utils/money";

function OwnerDashboardContent() {
  const router = useRouter();
  const filter = useAnalyticsFilter();
  const [data, setData] = useState<OwnerSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const handleLoadError = useCallback(
    (err: unknown) => {
      const message = err instanceof Error ? err.message : "Failed to load";
      setData(null);
      setError(message);
      setLoading(false);
      if (message === "unauthenticated") {
        clearSession();
        router.replace("/login");
      }
    },
    [router],
  );

  useEffect(() => {
    let cancelled = false;
    const token = getAccessToken();
    if (!token) {
      queueMicrotask(() => {
        if (!cancelled) {
          setError("Sign in as OWNER to view analytics.");
          setLoading(false);
          setData(null);
          router.replace("/login");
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

    fetchOwnerSummary(token, filter)
      .then((summary) => {
        if (!cancelled) {
          setData(summary);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          handleLoadError(err);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [filter, handleLoadError, router]);

  const retry = () => {
    const token = getAccessToken();
    if (!token) {
      setError("Sign in as OWNER to view analytics.");
      router.replace("/login");
      return;
    }
    setLoading(true);
    setError(null);
    fetchOwnerSummary(token, filter)
      .then((summary) => {
        setData(summary);
        setLoading(false);
      })
      .catch(handleLoadError);
  };

  const statusCount = (status: string) =>
    data?.bookings_by_status.find((s) => s.status === status)?.count ?? 0;

  const revenueSeries = useMemo(
    () =>
      (data?.revenue_over_time ?? []).map((point) => ({
        label: formatChartPeriod(point.period, data?.interval ?? "day"),
        period: point.period,
        revenue: point.amount_cents,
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

  const utilizationSeries = useMemo(
    () =>
      (data?.utilization_over_time ?? []).map((point) => ({
        label: formatChartPeriod(point.period, data?.interval ?? "day"),
        period: point.period,
        utilization: Math.round(point.utilization_pct * 10) / 10,
      })),
    [data],
  );

  const hasRevenue = revenueSeries.some((point) => point.revenue > 0);
  const hasBookings = bookingSeries.some((point) => point.total > 0);
  const changeLabel = formatChangePct(data?.revenue_change_pct);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className={typography.h2}>Owner dashboard</h1>
          <p className="mt-1 text-sm text-muted">
            Revenue and bookings derived from live payment and booking records.
          </p>
        </div>
        <DateRangeFilter />
      </div>

      {error && !data ? (
        <Card>
          <p className="text-sm text-danger">{error}</p>
          <Button type="button" variant="secondary" className="mt-4" onClick={retry}>
            Retry
          </Button>
        </Card>
      ) : null}

      <ResponsiveContainer>
        <MetricCard
          label="Realized revenue"
          value={data ? formatINRFromPaise(data.revenue_cents) : "—"}
          hint="Succeeded payments minus refunds"
        />
        <MetricCard label="Completed" value={String(statusCount("completed"))} />
        <MetricCard label="Active" value={String(statusCount("active"))} />
        <MetricCard label="Pending" value={String(statusCount("pending"))} />
        <MetricCard
          label="Vehicle utilization"
          value={
            data
              ? `${data.occupied_vehicles_now}/${data.vehicles_total}`
              : "—"
          }
          hint="Occupied now / total fleet"
        />
        <MetricCard
          label="Cancelled"
          value={String(statusCount("cancelled"))}
        />
      </ResponsiveContainer>

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartContainer
          title="Revenue trend"
          description="Track realized advertising revenue over time."
          loading={loading}
          error={error && data ? error : null}
          empty={!loading && !error && !hasRevenue}
          emptyMessage="No revenue recorded during this period."
          onRetry={retry}
          summary={
            data ? (
              <div>
                <p className="text-2xl font-semibold tracking-tight">
                  {formatINRFromPaise(data.revenue_cents)}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {changeLabel ??
                    "No comparable previous-period revenue to calculate change."}
                </p>
              </div>
            ) : null
          }
        >
          <LineChart
            data={revenueSeries}
            xKey="label"
            yIsCurrency
            series={[{ key: "revenue", label: "Revenue", color: chartColors.primary }]}
            labelFormatter={(label) => {
              const point = revenueSeries.find((item) => item.label === label);
              return point
                ? formatTooltipPeriod(point.period, data?.interval ?? "day")
                : label;
            }}
          />
        </ChartContainer>

        <ChartContainer
          title="Booking trend"
          description="Bookings created in the selected period by status."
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
              { key: "pending", label: "Pending", color: chartColors.muted },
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

      <ChartContainer
        title="Vehicle utilization"
        description="Share of fleet occupied by confirmed or active bookings in each period."
        loading={loading}
        error={error && data ? error : null}
        empty={
          !loading &&
          !error &&
          (!data?.utilization_available || utilizationSeries.length === 0)
        }
        emptyMessage={
          data && !data.utilization_available
            ? "Utilization is unavailable because the fleet inventory is empty."
            : "No utilization data for this period."
        }
        onRetry={retry}
      >
        <LineChart
          data={utilizationSeries}
          xKey="label"
          series={[
            {
              key: "utilization",
              label: "Utilization %",
              color: chartColors.accent,
            },
          ]}
          valueFormatter={(value) => `${value}%`}
          labelFormatter={(label) => {
            const point = utilizationSeries.find((item) => item.label === label);
            return point
              ? formatTooltipPeriod(point.period, data?.interval ?? "day")
              : label;
          }}
        />
      </ChartContainer>

      <div className="grid gap-6 lg:grid-cols-3">
        <RankedAmountList
          title="Revenue by business"
          items={data?.revenue_by_business ?? []}
          emptyMessage="No business revenue in this range."
        />
        <RankedAmountList
          title="Revenue by route"
          items={data?.revenue_by_route ?? []}
          emptyMessage="No route revenue in this range."
        />
        <RankedAmountList
          title="Revenue by vehicle"
          items={data?.revenue_by_vehicle ?? []}
          emptyMessage="No vehicle revenue in this range."
        />
      </div>

      {data ? (
        <Card>
          <p className="text-xs text-muted">{data.tracking_metrics_note}</p>
        </Card>
      ) : null}
    </div>
  );
}

export default function OwnerDashboardPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
      <OwnerDashboardContent />
    </Suspense>
  );
}
