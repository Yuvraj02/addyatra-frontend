"use client";

import { DataTable } from "@/components/common/data/data-table";
import { QueryState } from "@/components/common/feedback/query-state";
import { Badge } from "@/components/common/ui/badge";
import { typography } from "@/config/typography";
import { loadOwnerDrivers } from "@/features/owner/api/owner-lists";
import { useAuthedQuery } from "@/lib/hooks/use-authed-query";
import { statusTone } from "@/lib/utils/status";

export default function OwnerDriversPage() {
  const { data, error, loading, retry } = useAuthedQuery(loadOwnerDrivers);
  const rows = data?.drivers ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className={typography.h2}>Drivers</h1>
        <p className="mt-1 text-sm text-muted">
          Driver profiles linked to user accounts and assigned vehicles.
        </p>
      </div>
      <QueryState
        loading={loading}
        error={error}
        empty={rows.length === 0}
        emptyMessage="No drivers found."
        onRetry={retry}
      >
        <DataTable
          rows={rows}
          rowKey={(row) => row.id}
          columns={[
            {
              key: "name",
              header: "Name",
              render: (row) => data?.usersById.get(row.user_id)?.full_name ?? "Unknown driver",
            },
            {
              key: "email",
              header: "Email",
              render: (row) => data?.usersById.get(row.user_id)?.email ?? "—",
            },
            { key: "phone", header: "Phone", render: (row) => row.phone || "—" },
            { key: "license", header: "License", render: (row) => row.license_no },
            {
              key: "vehicle",
              header: "Vehicle",
              render: (row) =>
                data?.vehicles.find((vehicle) => vehicle.driver_id === row.id)?.plate_number ??
                "Unassigned",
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
