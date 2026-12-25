"use client";

import { DataTable } from "@/components/common/data/data-table";
import { QueryState } from "@/components/common/feedback/query-state";
import { Badge } from "@/components/common/ui/badge";
import { typography } from "@/config/typography";
import { fetchRoutes } from "@/features/routes/api/routes.api";
import { useAuthedQuery } from "@/lib/hooks/use-authed-query";
import { statusTone } from "@/lib/utils/status";

export default function OwnerRoutesPage() {
  const { data, error, loading, retry } = useAuthedQuery(fetchRoutes);
  const rows = data ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className={typography.h2}>Routes</h1>
        <p className="mt-1 text-sm text-muted">
          Advertising corridors used by fleet vehicles and bookings.
        </p>
      </div>
      <QueryState
        loading={loading}
        error={error}
        empty={rows.length === 0}
        emptyMessage="No routes found."
        onRetry={retry}
      >
        <DataTable
          rows={rows}
          rowKey={(row) => row.id}
          columns={[
            { key: "name", header: "Name", render: (row) => row.name },
            {
              key: "path",
              header: "Path",
              render: (row) => `${row.start_location} → ${row.end_location}`,
            },
            {
              key: "distance",
              header: "Distance",
              render: (row) => `${row.distance_km} km`,
            },
            {
              key: "duration",
              header: "Duration",
              render: (row) => `${row.estimated_duration_minutes} min`,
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
