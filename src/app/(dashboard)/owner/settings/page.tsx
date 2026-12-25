"use client";

import { QueryState } from "@/components/common/feedback/query-state";
import { Badge } from "@/components/common/ui/badge";
import { Card } from "@/components/common/ui/card";
import { typography } from "@/config/typography";
import { fetchCurrentUser } from "@/features/users/api/users.api";
import { useAuthedQuery } from "@/lib/hooks/use-authed-query";
import { statusTone } from "@/lib/utils/status";

export default function OwnerSettingsPage() {
  const { data, error, loading, retry } = useAuthedQuery(fetchCurrentUser);

  return (
    <div className="space-y-6">
      <div>
        <h1 className={typography.h2}>Settings</h1>
        <p className="mt-1 text-sm text-muted">
          Signed-in owner profile. Use Log out in the sidebar to end this session.
        </p>
      </div>
      <QueryState
        loading={loading}
        error={error}
        empty={!data}
        emptyMessage="No profile found."
        onRetry={retry}
      >
        {data ? (
          <Card className="max-w-xl space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-muted">Name</p>
              <p className="mt-1 text-sm">{data.full_name}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-muted">Email</p>
              <p className="mt-1 text-sm">{data.email}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-muted">Phone</p>
              <p className="mt-1 text-sm">{data.phone || "—"}</p>
            </div>
            <div className="flex gap-2">
              <Badge tone="primary">{data.role}</Badge>
              <Badge tone={statusTone(data.status)}>{data.status}</Badge>
            </div>
          </Card>
        ) : null}
      </QueryState>
    </div>
  );
}
