// Animated Number: a number whose digits roll to their new value when it changes, each on its own
// reel, the lowest place first (registry/core/animated-number.ts draws and moves them).
export const name = "animated-number";

export const classes = {
  // Every digit as wide as every other, so the number does not jitter while it rolls.
  root: "relative inline-block whitespace-nowrap tabular-nums",
  label: "sr-only",
  number: "inline-block",
  // A digit's window: one line tall, its reel fading out above and below it (the padding gives the
  // fade room outside the line, the negative margin keeps the line its height). An invisible 0
  // in it gives it its size and its baseline.
  digit: "relative inline-block -my-[0.25em] py-[0.25em] [mask-image:linear-gradient(to_bottom,transparent,#000_0.25em,#000_calc(100%-0.25em),transparent)]",
  digitSizer: "invisible",
  // Each digit on the reel padded like the window, so its neighbours sit past the fade at rest
  // and never show a sliver above or below the number.
  reel: "absolute inset-x-0 top-0 flex flex-col",
  reelDigit: "box-content block h-[1lh] py-[0.25em] text-center",
  // Signs, separators and symbols: clipped at the sides so they can open and close.
  symbol: "inline-block whitespace-pre [clip-path:inset(-0.5em_0)]",
};

export const snippets = (c) => `<!-- animated-number: give it data-value (and data-locales, data-format as JSON for
     Intl.NumberFormat), then initAnimatedNumber(el) draws it; .update(value) rolls it on. -->
<span data-midone="animated-number" data-value="1284.5" data-format='{"style":"currency","currency":"USD"}' class="${c.root}"></span>`;
