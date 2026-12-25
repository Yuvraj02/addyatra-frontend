"use client";

import { DataTable } from "@/components/common/data/data-table";
import { QueryState } from "@/components/common/feedback/query-state";
import { Badge } from "@/components/common/ui/badge";
import { typography } from "@/config/typography";
import { loadOwnerVehicles } from "@/features/owner/api/owner-lists";
import { useAuthedQuery } from "@/lib/hooks/use-authed-query";
import { statusTone } from "@/lib/utils/status";

export default function OwnerVehiclesPage() {
  const { data, error, loading, retry } = useAuthedQuery(loadOwnerVehicles);
  const rows = data?.vehicles ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className={typography.h2}>Vehicles</h1>
        <p className="mt-1 text-sm text-muted">
          Fleet inventory with assigned driver and route.
        </p>
      </div>
      <QueryState
        loading={loading}
        error={error}
        empty={rows.length === 0}
        emptyMessage="No vehicles found."
        onRetry={retry}
      >
        <DataTable
          rows={rows}
          rowKey={(row) => row.id}
          columns={[
            { key: "plate", header: "Plate", render: (row) => row.plate_number },
            { key: "type", header: "Type", render: (row) => row.vehicle_type },
            {
              key: "status",
              header: "Status",
              render: (row) => <Badge tone={statusTone(row.status)}>{row.status}</Badge>,
            },
            {
              key: "driver",
              header: "Driver",
              render: (row) => {
                const driver = row.driver_id ? data?.driversById.get(row.driver_id) : undefined;
                const user = driver ? data?.usersById.get(driver.user_id) : undefined;
                return user?.full_name ?? "Unassigned";
              },
            },
            {
              key: "route",
              header: "Route",
              render: (row) =>
                (row.route_id ? data?.routesById.get(row.route_id)?.name : undefined) ??
                "Unassigned",
            },
            {
              key: "screen",
              header: "Screen",
              render: (row) => `${row.screen_width_cm} × ${row.screen_height_cm} cm`,
            },
          ]}
        />
      </QueryState>
    </div>
  );
}
