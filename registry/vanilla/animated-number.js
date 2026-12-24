// Animated Number for plain HTML, Laravel Blade and Django: a number whose digits roll when it
// changes (animated-number.html).
//
//   import { initAnimatedNumber } from "./animated-number.js";
//   const total = initAnimatedNumber(document.querySelector('[data-midone="animated-number"]'));
//   total.update(1310.25);
//
// On the root: data-value, data-locales ("en-US"), data-format (Intl.NumberFormat's options as
// JSON, e.g. {"style":"currency","currency":"USD"}).
import { createAnimatedNumber } from "./animated-number-core.js";

// @midone-classes animated-number (written by npm run sync from spec/animated-number.js: change them there)
const classes = {
  root: "relative inline-block whitespace-nowrap tabular-nums",
  label: "sr-only",
  number: "inline-block",
  digit: "relative inline-block -my-[0.25em] py-[0.25em] [mask-image:linear-gradient(to_bottom,transparent,#000_0.25em,#000_calc(100%-0.25em),transparent)]",
  digitSizer: "invisible",
  reel: "absolute inset-x-0 top-0 flex flex-col",
  reelDigit: "box-content block h-[1lh] py-[0.25em] text-center",
  symbol: "inline-block whitespace-pre [clip-path:inset(-0.5em_0)]",
};
// @end

export { classes };

/** Draws the number in `root` from its data-value; `update(value)` rolls it to another. */
export function initAnimatedNumber(root, options = {}) {
  const flow = createAnimatedNumber(root, classes);
  let locales = options.locales ?? root.dataset.locales;
  let format = options.format ?? (root.dataset.format ? JSON.parse(root.dataset.format) : undefined);
  const update = (value, next = {}) => {
    if ("locales" in next) locales = next.locales;
    if ("format" in next) format = next.format;
    root.dataset.value = String(value);
    flow.update(Number(value), { locales, format });
  };
  update(options.value ?? Number(root.dataset.value ?? 0));
  return { update, destroy: flow.destroy };
}
