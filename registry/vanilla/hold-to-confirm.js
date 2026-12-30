// Hold to Confirm for plain HTML, Laravel Blade and Django (hold-to-confirm.html).
//
//   import { initHoldToConfirm } from "./hold-to-confirm.js";
//   const x = initHoldToConfirm(document.querySelector('[data-midone="hold-to-confirm"]'), { onConfirm });
//   x.update({ ... });   x.destroy();
//
// Options come from the root's data- attributes (data-label, data-done-label, data-duration, data-reset-after, data-disabled), or are given.
import { createHoldToConfirm } from "./hold-to-confirm-core.js";

// @midone-classes hold-to-confirm (written by npm run sync from spec/hold-to-confirm.js: change them there)
const classes = {
  root: "relative inline-flex h-10 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-control border border-danger/40 bg-card px-4 text-sm font-medium text-danger shadow-control outline-none select-none transition-[scale] duration-150 ease-out focus-visible:ring-3 focus-visible:ring-ring active:scale-[0.97] data-done:border-success/40 data-done:text-success data-disabled:pointer-events-none data-disabled:opacity-50",
  fill: "pointer-events-none absolute inset-0 origin-left rtl:origin-right bg-danger/15 data-done:bg-success/15",
  label: "relative flex items-center gap-2",
  icon: "size-4 shrink-0",
};
// @end

export { classes };

const num = (v) => (v === undefined || v === "" ? undefined : Number(v));
const set = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));

/** Draws it in `root` from its data- attributes and `options`; returns update and destroy. */
export function initHoldToConfirm(root, options = {}) {
  const d = root.dataset;
  return createHoldToConfirm(root, classes, {
    ...set({
    label: d.label,
    doneLabel: d.doneLabel,
    duration: num(d.duration),
    resetAfter: num(d.resetAfter),
    disabled: d.disabled === undefined ? undefined : d.disabled !== "false",
    }),
    ...options,
  });
}
