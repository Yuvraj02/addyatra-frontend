"use client";

import { DataTable } from "@/components/common/data/data-table";
import { QueryState } from "@/components/common/feedback/query-state";
import { Badge } from "@/components/common/ui/badge";
import { typography } from "@/config/typography";
import { loadOwnerBusinesses } from "@/features/owner/api/owner-lists";
import { useAuthedQuery } from "@/lib/hooks/use-authed-query";
import { statusTone } from "@/lib/utils/status";

export default function OwnerBusinessesPage() {
  const { data, error, loading, retry } = useAuthedQuery(loadOwnerBusinesses);
  const rows = data?.businesses ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className={typography.h2}>Businesses</h1>
        <p className="mt-1 text-sm text-muted">
          Advertiser businesses linked to customer accounts.
        </p>
      </div>
      <QueryState
        loading={loading}
        error={error}
        empty={rows.length === 0}
        emptyMessage="No businesses found."
        onRetry={retry}
      >
        <DataTable
          rows={rows}
          rowKey={(row) => row.id}
          columns={[
            { key: "name", header: "Name", render: (row) => row.name },
            { key: "category", header: "Category", render: (row) => row.category || "—" },
            {
              key: "owner",
              header: "Customer",
              render: (row) =>
                data?.usersById.get(row.owner_user_id)?.full_name ?? "Unknown customer",
            },
            { key: "phone", header: "Phone", render: (row) => row.phone || "—" },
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
