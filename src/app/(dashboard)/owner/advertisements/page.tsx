"use client";

import { DataTable } from "@/components/common/data/data-table";
import { QueryState } from "@/components/common/feedback/query-state";
import { Badge } from "@/components/common/ui/badge";
import { typography } from "@/config/typography";
import { loadOwnerAdvertisements } from "@/features/owner/api/owner-lists";
import { useAuthedQuery } from "@/lib/hooks/use-authed-query";
import { statusTone } from "@/lib/utils/status";

export default function OwnerAdvertisementsPage() {
  const { data, error, loading, retry } = useAuthedQuery(loadOwnerAdvertisements);
  const rows = data?.advertisements ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className={typography.h2}>Advertisements</h1>
        <p className="mt-1 text-sm text-muted">
          Creatives owned by advertiser businesses.
        </p>
      </div>
      <QueryState
        loading={loading}
        error={error}
        empty={rows.length === 0}
        emptyMessage="No advertisements found."
        onRetry={retry}
      >
        <DataTable
          rows={rows}
          rowKey={(row) => row.id}
          columns={[
            { key: "title", header: "Title", render: (row) => row.title },
            {
              key: "business",
              header: "Business",
              render: (row) =>
                data?.businessesById.get(row.business_id)?.name ?? "Unknown business",
            },
            { key: "media", header: "Media", render: (row) => row.media_type },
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
