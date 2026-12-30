// Range Histogram for plain HTML, Laravel Blade and Django (range-histogram.html).
//
//   import { initRangeHistogram } from "./range-histogram.js";
//   const x = initRangeHistogram(document.querySelector('[data-midone="range-histogram"]'), { onValueChange });
//   x.update({ ... });   x.destroy();
//
// Options come from the root's data- attributes (data-label, data-bars, data-value, data-min, data-max, data-step, data-prefix), or are given.
import { createRangeHistogram } from "./range-histogram-core.js";

// @midone-classes range-histogram (written by npm run sync from spec/range-histogram.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-3 select-none",
  head: "flex items-center justify-between text-xs",
  label: "font-medium",
  value: "text-muted-foreground tabular-nums",
  bars: "flex h-16 items-end gap-px",
  bar: "min-h-px flex-1 origin-bottom rounded-t-[2px] bg-muted transition-colors duration-200 data-in:bg-primary",
  control: "relative -mt-1 flex h-6 touch-none items-center",
  track: "relative h-1 w-full rounded-full bg-muted",
  range: "absolute inset-y-0 rounded-full bg-primary",
  thumb: "absolute top-1/2 size-4 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 cursor-grab rounded-full border-2 border-primary bg-card shadow-control outline-none transition-[scale] duration-150 ease-out hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring data-dragging:scale-125 data-dragging:cursor-grabbing",
};
// @end

export { classes };

const num = (v) => (v === undefined || v === "" ? undefined : Number(v));
const set = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));

/** Draws it in `root` from its data- attributes and `options`; returns update and destroy. */
export function initRangeHistogram(root, options = {}) {
  const d = root.dataset;
  return createRangeHistogram(root, classes, {
    ...set({
    label: d.label,
    bars: d.bars ? JSON.parse(d.bars) : undefined,
    value: d.value ? JSON.parse(d.value) : undefined,
    min: num(d.min),
    max: num(d.max),
    step: num(d.step),
    prefix: d.prefix,
    }),
    ...options,
  });
}
