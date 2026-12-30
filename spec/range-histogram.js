// Range Histogram: a range picked with two thumbs over a histogram of the values, the bars inside the
// range lit (registry/core/range-histogram.ts draws and moves it).
export const name = "range-histogram";

export const classes = {
  root: "flex w-full flex-col gap-3 select-none",
  head: "flex items-center justify-between text-xs",
  label: "font-medium",
  value: "text-muted-foreground tabular-nums",
  bars: "flex h-16 items-end gap-px",
  // Each bar grows from the floor; inside the range it takes the primary color.
  bar: "min-h-px flex-1 origin-bottom rounded-t-[2px] bg-muted transition-colors duration-200 data-in:bg-primary",
  control: "relative -mt-1 flex h-6 touch-none items-center",
  track: "relative h-1 w-full rounded-full bg-muted",
  range: "absolute inset-y-0 rounded-full bg-primary",
  thumb: "absolute top-1/2 size-4 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 cursor-grab rounded-full border-2 border-primary bg-card shadow-control outline-none transition-[scale] duration-150 ease-out hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring data-dragging:scale-125 data-dragging:cursor-grabbing",
};

export const snippets = (c) => `<!-- range-histogram: data-label, data-min, data-max, data-step, data-value ("[20,80]"), data-bars
     (the histogram's heights, "[3,5,9,...]"), data-prefix, then initRangeHistogram(el). -->
<div data-midone="range-histogram" data-label="Nightly rate" data-min="0" data-max="300" data-step="5" data-value="[60,240]" data-prefix="$"
  data-bars="[2,3,5,8,12,18,22,26,24,20,17,15,18,21,16,12,9,7,5,4,3,2,2,1]" class="${c.root}"></div>`;
