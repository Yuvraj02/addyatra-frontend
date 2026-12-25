import type { ReactNode } from "react";
import { Button } from "@/components/common/ui/button";
import { Card } from "@/components/common/ui/card";

type QueryStateProps = {
  loading: boolean;
  error: string | null;
  empty: boolean;
  emptyMessage: string;
  onRetry: () => void;
  children: ReactNode;
};

export function QueryState({
  loading,
  error,
  empty,
  emptyMessage,
  onRetry,
  children,
}: QueryStateProps) {
  if (loading) {
    return <p className="text-sm text-muted">Loading…</p>;
  }

  if (error) {
    return (
      <Card>
        <p className="text-sm text-danger">{error}</p>
        <Button type="button" variant="secondary" className="mt-4" onClick={onRetry}>
          Retry
        </Button>
      </Card>
    );
  }

  if (empty) {
    return (
      <Card>
        <p className="text-sm text-muted">{emptyMessage}</p>
      </Card>
    );
  }

  return children;
}
