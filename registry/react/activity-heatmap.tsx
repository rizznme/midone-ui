import { useLayoutEffect, useRef } from "react";
import { cn } from "./cn";
import { createActivityHeatmap, type ActivityHeatmapHandle } from "./activity-heatmap-core";

// @midone-classes activity-heatmap (written by npm run sync from spec/activity-heatmap.js: change them there)
const classes = {
  root: "relative flex w-full flex-col gap-2 text-xs outline-none",
  summary: "text-sm text-muted-foreground",
  scroll: "overflow-x-auto pb-1",
  grid: "relative inline-grid grid-flow-col grid-rows-[auto_repeat(7,0.75rem)] gap-[3px]",
  month: "row-start-1 h-4 w-3 overflow-visible text-[11px] whitespace-nowrap text-muted-foreground",
  weekday: "pe-1.5 text-[10px] leading-3 text-muted-foreground",
  cell: "size-3 rounded-[3px] bg-muted outline-offset-1 transition-[scale] duration-150 hover:scale-125 data-[level=1]:bg-primary/25 data-[level=2]:bg-primary/50 data-[level=3]:bg-primary/75 data-[level=4]:bg-primary data-active:outline-2 data-active:outline-ring",
  legend: "flex items-center justify-end gap-1 text-[11px] text-muted-foreground",
  tip: "pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-item bg-foreground px-2 py-1 text-xs font-medium whitespace-nowrap text-background opacity-0 transition-opacity duration-100 data-shown:opacity-100",
} as const;
// @end

/** Only what is set, so a prop left out keeps the engine's own. */
const set = <T extends object>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;

export type ActivityHeatmapProps = {
  /** How much happened each day, dates as 2026-12-24. Days not listed count as none. */
  days: { date: string; count: number }[];
  /** What it shows, for the total and screen readers. */
  label: string;
  /** What is counted, in the tip: "orders", "commits". */
  unit?: string;
  /** How many weeks, ending at `end`. */
  weeks?: number;
  /** The last day shown. Default: the latest day in `days`. */
  end?: string;
  className?: string;
};

/** <ActivityHeatmap label="Orders" unit="orders" days={days} /> */
export function ActivityHeatmap({ days, label, unit, weeks = 26, end, className }: ActivityHeatmapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const flow = useRef<ActivityHeatmapHandle | null>(null);
  // The callbacks of the latest render, so the engine always calls the current ones.
  const callbacks = useRef({  });
  useLayoutEffect(() => {
    callbacks.current = {  };
  });
  // What the engine draws, by what it says: an inline object or array is new each render.
  const key = JSON.stringify(set({ days, label, unit, weeks, end }));
  useLayoutEffect(() => {
    flow.current = createActivityHeatmap(ref.current!, classes, { ...JSON.parse(key),  });
    return () => {
      flow.current?.destroy();
      flow.current = null;
    };
    // Made once; what changes after goes through update below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useLayoutEffect(() => {
    flow.current?.update(JSON.parse(key));
  }, [key]);
  // Its content is the engine's (registry/core/activity-heatmap.ts), never React's.
  return <div data-midone="activity-heatmap" ref={ref} className={cn(classes.root, className)} />;
}
