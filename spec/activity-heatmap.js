// Activity Heatmap: a square a day, a column a week, darker the more happened, with the count and the
// day on hover or with the keys (registry/core/activity-heatmap.ts draws it).
export const name = "activity-heatmap";

export const classes = {
  root: "relative flex w-full flex-col gap-2 text-xs outline-none",
  summary: "text-sm text-muted-foreground",
  scroll: "overflow-x-auto pb-1",
  grid: "relative inline-grid grid-flow-col grid-rows-[auto_repeat(7,0.75rem)] gap-[3px]",
  // As narrow as a square: the name runs on over the next columns instead of widening its own.
  month: "row-start-1 h-4 w-3 overflow-visible text-[11px] whitespace-nowrap text-muted-foreground",
  weekday: "pe-1.5 text-[10px] leading-3 text-muted-foreground",
  // Five levels: nothing, then four steps of the primary color.
  cell: "size-3 rounded-[3px] bg-muted outline-offset-1 transition-[scale] duration-150 hover:scale-125 data-[level=1]:bg-primary/25 data-[level=2]:bg-primary/50 data-[level=3]:bg-primary/75 data-[level=4]:bg-primary data-active:outline-2 data-active:outline-ring",
  legend: "flex items-center justify-end gap-1 text-[11px] text-muted-foreground",
  tip: "pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-item bg-foreground px-2 py-1 text-xs font-medium whitespace-nowrap text-background opacity-0 transition-opacity duration-100 data-shown:opacity-100",
};

export const snippets = (c) => `<!-- activity-heatmap: data-days (JSON, [{"date":"2026-12-01","count":3}, ...]), data-label, data-unit
     ("orders"), data-weeks (how many, ending at the last day), then initActivityHeatmap(el). -->
<div data-midone="activity-heatmap" data-label="Orders" data-unit="orders" data-weeks="26" data-days='[{"date":"2026-12-01","count":3}]' class="${c.root}"></div>`;
