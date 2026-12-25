"use client";

import { DataTable } from "@/components/common/data/data-table";
import { QueryState } from "@/components/common/feedback/query-state";
import { Badge } from "@/components/common/ui/badge";
import { typography } from "@/config/typography";
import { loadOwnerBookings } from "@/features/owner/api/owner-lists";
import { useAuthedQuery } from "@/lib/hooks/use-authed-query";
import { formatINRFromPaise } from "@/lib/utils/money";
import { formatDate, statusTone } from "@/lib/utils/status";

export default function OwnerBookingsPage() {
  const { data, error, loading, retry } = useAuthedQuery(loadOwnerBookings);
  const rows = data?.bookings ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className={typography.h2}>Bookings</h1>
        <p className="mt-1 text-sm text-muted">
          Campaign bookings connected to business, advertisement, route, and vehicle.
        </p>
      </div>
      <QueryState
        loading={loading}
        error={error}
        empty={rows.length === 0}
        emptyMessage="No bookings found."
        onRetry={retry}
      >
        <DataTable
          rows={rows}
          rowKey={(row) => row.id}
          columns={[
            {
              key: "business",
              header: "Business",
              render: (row) => data?.businessesById.get(row.business_id)?.name ?? "Unknown business",
            },
            {
              key: "ad",
              header: "Advertisement",
              render: (row) =>
                data?.advertisementsById.get(row.advertisement_id)?.title ?? "Unknown creative",
            },
            {
              key: "customer",
              header: "Customer",
              render: (row) =>
                data?.usersById.get(row.customer_user_id)?.full_name ?? "Unknown customer",
            },
            {
              key: "route",
              header: "Route",
              render: (row) => data?.routesById.get(row.route_id)?.name ?? "Unknown route",
            },
            {
              key: "vehicle",
              header: "Vehicle",
              render: (row) =>
                (row.vehicle_id ? data?.vehiclesById.get(row.vehicle_id)?.plate_number : undefined) ??
                "Unassigned",
            },
            {
              key: "window",
              header: "Window",
              render: (row) => `${formatDate(row.starts_at)} – ${formatDate(row.ends_at)}`,
            },
            {
              key: "price",
              header: "Price",
              render: (row) => formatINRFromPaise(row.price_cents),
            },
            {
              key: "status",
              header: "Status",
              render: (row) => <Badge tone={statusTone(row.status)}>{row.status}</Badge>,
            },
          ]}
        />
      </QueryState>
    </div>
  );
}
