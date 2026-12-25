export type ChartSeries = {
  key: string;
  label: string;
  color?: string;
};

export type LineChartPoint = Record<string, string | number | null>;

export type LineChartProps = {
  data: LineChartPoint[];
  series: ChartSeries[];
  xKey: string;
  height?: number;
  valueFormatter?: (value: number) => string;
  labelFormatter?: (label: string) => string;
  yIsCurrency?: boolean;
};
