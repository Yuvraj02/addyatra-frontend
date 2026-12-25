import { formatINRFromPaise } from "@/lib/utils/money";

type TooltipRow = {
  label: string;
  value: string;
  color?: string;
};

type ChartTooltipProps = {
  active?: boolean;
  label?: string;
  rows?: TooltipRow[];
};

export function ChartTooltip({ active, label, rows = [] }: ChartTooltipProps) {
  if (!active || rows.length === 0) {
    return null;
  }

  return (
    <div className="rounded-md border border-border bg-surface px-3 py-2 shadow-md">
      {label ? <p className="text-xs font-medium text-muted">{label}</p> : null}
      <ul className="mt-1 space-y-1">
        {rows.map((row) => (
          <li key={row.label} className="flex items-center gap-2 text-sm">
            {row.color ? (
              <span
                className="h-2 w-2 rounded-full"
                style={{ background: row.color }}
                aria-hidden
              />
            ) : null}
            <span className="text-muted">{row.label}:</span>
            <span className="font-medium text-foreground">{row.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function moneyTooltipValue(paise: number) {
  return formatINRFromPaise(paise);
}
