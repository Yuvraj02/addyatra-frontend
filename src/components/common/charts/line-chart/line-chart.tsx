"use client";

import { useEffect, useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart as RechartsLineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { chartColors, chartMotion } from "@/config/chart-theme";
import { formatINRFromPaise } from "@/lib/utils/money";
import { ChartTooltip } from "../chart-tooltip";
import type { LineChartProps } from "./line-chart.types";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return reduced;
}

export function LineChart({
  data,
  series,
  xKey,
  height = 280,
  valueFormatter,
  labelFormatter,
  yIsCurrency = false,
}: LineChartProps) {
  const reducedMotion = usePrefersReducedMotion();
  const formatValue =
    valueFormatter ??
    ((value: number) =>
      yIsCurrency ? formatINRFromPaise(value) : String(Math.round(value)));

  return (
    <div style={{ width: "100%", height }} className="min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLineChart
          data={data}
          margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
        >
          <CartesianGrid
            stroke={chartColors.border}
            strokeDasharray="3 3"
            vertical={false}
          />
          <XAxis
            dataKey={xKey}
            tick={{ fill: "var(--muted)", fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: "var(--border)" }}
            minTickGap={28}
          />
          <YAxis
            tick={{ fill: "var(--muted)", fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            width={yIsCurrency ? 72 : 40}
            tickFormatter={(value: number) =>
              yIsCurrency
                ? new Intl.NumberFormat("en-IN", {
                    notation: "compact",
                    maximumFractionDigits: 1,
                  }).format(value / 100)
                : String(value)
            }
          />
          <Tooltip
            cursor={{ stroke: "var(--border)", strokeWidth: 1 }}
            content={({ active, label, payload }) => (
              <ChartTooltip
                active={Boolean(active)}
                label={
                  labelFormatter
                    ? labelFormatter(String(label ?? ""))
                    : String(label ?? "")
                }
                rows={(payload ?? []).map((item) => ({
                  label: String(item.name ?? item.dataKey),
                  value: formatValue(Number(item.value ?? 0)),
                  color: typeof item.color === "string" ? item.color : undefined,
                }))}
              />
            )}
          />
          {series.length > 1 ? (
            <Legend
              verticalAlign="top"
              height={28}
              wrapperStyle={{ fontSize: 12, color: "var(--muted)" }}
            />
          ) : null}
          {series.map((item, index) => (
            <Line
              key={item.key}
              type="monotone"
              dataKey={item.key}
              name={item.label}
              stroke={item.color ?? chartColors.series[index % chartColors.series.length]}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
              isAnimationActive={!reducedMotion}
              animationDuration={chartMotion.durationMs}
              animationEasing="ease-out"
            />
          ))}
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );
}
