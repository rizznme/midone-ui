import { useEffect, useRef } from "react";
import { cn } from "./cn";
import { chartLegend, createChart, type ChartOptions } from "./chart-core";

// @midone-classes chart (written by npm run sync from spec/chart.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-4",
  canvas: "relative w-full",
  center: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center",
  centerValue: "text-xl font-semibold text-foreground",
  centerLabel: "text-xs text-muted-foreground",
  legend: {
    row: "flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs",
    list: "flex w-full flex-col gap-2.5",
  },
  legendItem: "flex items-center gap-2 text-muted-foreground",
  swatch: "size-2 shrink-0 rounded-full",
  color: {
    primary: "bg-primary",
    secondary: "bg-secondary",
    success: "bg-success",
    danger: "bg-danger",
    pending: "bg-pending",
    warning: "bg-warning",
  },
  legendValue: "ms-auto font-medium text-foreground",
} as const;
// @end

export type { ChartColor, ChartSeries, ChartType } from "./chart-core";
export type ChartProps = ChartOptions & {
  /** In pixels; 260 by default, 200 for a doughnut. */
  height?: number;
  legend?: boolean;
  /** Written in a doughnut's hole: "1,304", with centerLabel under it. */
  center?: string;
  centerLabel?: string;
  className?: string;
};

/** <Chart type="area" labels={months} series={[{ label: "Sales", data: sales }]} prefix="$" /> */
export function Chart({ height, legend = true, center, centerLabel, className, ...options }: ChartProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const chart = useRef<ReturnType<typeof createChart> | null>(null);
  const data = JSON.stringify(options);
  useEffect(() => {
    chart.current = createChart(canvas.current!, options);
    return () => chart.current?.destroy();
  }, []);
  useEffect(() => chart.current?.update(JSON.parse(data)), [data]);
  const list = options.type === "doughnut";
  return (
    <div data-midone="chart" data-type={options.type} className={cn(classes.root, className)}>
      <div className={classes.canvas} style={{ height: height ?? (list ? 200 : 260) }}>
        <canvas ref={canvas} />
        {center && (
          <div className={classes.center}>
            <span className={classes.centerValue}>{center}</span>
            {centerLabel && <span className={classes.centerLabel}>{centerLabel}</span>}
          </div>
        )}
      </div>
      {legend && (
        <ul className={classes.legend[list ? "list" : "row"]}>
          {chartLegend(options).map((item) => (
            <li key={item.label} className={classes.legendItem}>
              <span className={cn(classes.swatch, classes.color[item.color])} />
              {item.label}
              {item.value && <span className={classes.legendValue}>{item.value}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
