// Activity Heatmap for plain HTML, Laravel Blade and Django (activity-heatmap.html).
//
//   import { initActivityHeatmap } from "./activity-heatmap.js";
//   const x = initActivityHeatmap(document.querySelector('[data-midone="activity-heatmap"]'), {  });
//   x.update({ ... });   x.destroy();
//
// Options come from the root's data- attributes (data-days, data-label, data-unit, data-weeks, data-end), or are given.
import { createActivityHeatmap } from "./activity-heatmap-core.js";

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
};
// @end

export { classes };

const num = (v) => (v === undefined || v === "" ? undefined : Number(v));
const set = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));

/** Draws it in `root` from its data- attributes and `options`; returns update and destroy. */
export function initActivityHeatmap(root, options = {}) {
  const d = root.dataset;
  return createActivityHeatmap(root, classes, {
    ...set({
    days: d.days ? JSON.parse(d.days) : undefined,
    label: d.label,
    unit: d.unit,
    weeks: num(d.weeks),
    end: d.end,
    }),
    ...options,
  });
}
