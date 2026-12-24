// Image Compare for plain HTML, Laravel Blade and Django (image-compare.html).
//
//   import { initImageCompare } from "./image-compare.js";
//   const x = initImageCompare(document.querySelector('[data-midone="image-compare"]'), { onValueChange });
//   x.update({ ... });   x.destroy();
//
// Options come from the root's data- attributes (data-before, data-after, data-value, data-labels), or are given.
import { createImageCompare } from "./image-compare-core.js";

// @midone-classes image-compare (written by npm run sync from spec/image-compare.js: change them there)
const classes = {
  root: "relative w-full touch-none overflow-hidden rounded-box bg-muted select-none",
  image: "block h-full w-full object-cover",
  before: "absolute inset-0 h-full w-full object-cover",
  line: "pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-card shadow-control",
  handle: "absolute top-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-card text-foreground shadow-popup outline-none transition-[scale] duration-150 ease-out hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring data-dragging:scale-110",
  tag: "pointer-events-none absolute top-3 rounded-full bg-background/75 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur transition-opacity duration-200",
};
// @end

export { classes };

const num = (v) => (v === undefined || v === "" ? undefined : Number(v));
const set = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));

/** Draws it in `root` from its data- attributes and `options`; returns update and destroy. */
export function initImageCompare(root, options = {}) {
  const d = root.dataset;
  return createImageCompare(root, classes, {
    ...set({
    before: d.before ? { src: d.before, alt: d.beforeAlt ?? "" } : undefined,
    after: d.after ? { src: d.after, alt: d.afterAlt ?? "" } : undefined,
    value: num(d.value),
    labels: d.labels ? JSON.parse(d.labels) : undefined,
    }),
    ...options,
  });
}
