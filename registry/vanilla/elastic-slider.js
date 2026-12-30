// Elastic Slider for plain HTML, Laravel Blade and Django (elastic-slider.html).
//
//   import { initElasticSlider } from "./elastic-slider.js";
//   const x = initElasticSlider(document.querySelector('[data-midone="elastic-slider"]'), { onValueChange });
//   x.update({ ... });   x.destroy();
//
// Options come from the root's data- attributes (data-label, data-value, data-min, data-max, data-step, data-suffix, data-name, data-disabled), or are given.
import { createElasticSlider } from "./elastic-slider-core.js";

// @midone-classes elastic-slider (written by npm run sync from spec/elastic-slider.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-3 select-none data-disabled:pointer-events-none data-disabled:opacity-50",
  head: "flex items-center justify-between text-xs",
  label: "font-medium",
  value: "text-muted-foreground tabular-nums transition-opacity duration-150 data-hidden:opacity-0",
  control: "relative flex h-6 touch-none items-center",
  track: "relative h-1.5 w-full rounded-full bg-muted",
  range: "absolute inset-y-0 start-0 rounded-full bg-primary",
  thumb: "absolute top-1/2 size-4 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 cursor-grab rounded-full border-2 border-primary bg-card shadow-control outline-none transition-[scale,box-shadow] duration-150 ease-out hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring data-dragging:scale-125 data-dragging:cursor-grabbing",
  tag: "pointer-events-none absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 origin-bottom rounded-item bg-foreground px-2 py-0.5 text-xs font-medium whitespace-nowrap text-background tabular-nums opacity-0 transition-opacity duration-150 data-shown:opacity-100",
};
// @end

export { classes };

const num = (v) => (v === undefined || v === "" ? undefined : Number(v));
const set = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));

/** Draws it in `root` from its data- attributes and `options`; returns update and destroy. */
export function initElasticSlider(root, options = {}) {
  const d = root.dataset;
  return createElasticSlider(root, classes, {
    ...set({
    label: d.label,
    value: num(d.value),
    min: num(d.min),
    max: num(d.max),
    step: num(d.step),
    suffix: d.suffix,
    name: d.name,
    disabled: d.disabled === undefined ? undefined : d.disabled !== "false",
    }),
    ...options,
  });
}
