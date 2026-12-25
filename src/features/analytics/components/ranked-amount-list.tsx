import { Card } from "@/components/common/ui/card";
import { typography } from "@/config/typography";
import { formatINRFromPaise } from "@/lib/utils/money";
import type { NamedAmount } from "../api/analytics.api";

type RankedAmountListProps = {
  title: string;
  items: NamedAmount[];
  emptyMessage: string;
};

export function RankedAmountList({
  title,
  items,
  emptyMessage,
}: RankedAmountListProps) {
  const ranked = [...items]
    .sort((a, b) => b.amount_cents - a.amount_cents)
    .slice(0, 8);

  return (
    <Card>
      <h2 className={typography.h4}>{title}</h2>
      <div className="mt-4 space-y-2">
        {ranked.length === 0 ? (
          <p className="text-sm text-muted">{emptyMessage}</p>
        ) : (
          ranked.map((row) => (
            <div
              key={row.id}
              className="flex items-center justify-between gap-3 border-b border-border py-2 text-sm"
            >
              <span className="truncate font-medium">{row.name || row.id}</span>
              <span className="shrink-0">{formatINRFromPaise(row.amount_cents)}</span>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
