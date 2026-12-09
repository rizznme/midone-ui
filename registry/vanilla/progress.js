// Progress for plain HTML, Laravel Blade and Django: copy the markup from progress.html.
// To move it later: setProgress(el, 80) for a bar or a ring.

// @midone-classes progress (written by npm run sync from spec/progress.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-2",
  head: "flex items-center justify-between text-xs",
  label: "font-medium",
  value: "text-muted-foreground tabular-nums",
  track: "h-2 w-full overflow-hidden rounded-full bg-muted",
  range: "h-full rounded-full border border-primary/90 bg-primary/40 transition-all duration-500",
  circle: {
    root: "relative inline-flex shrink-0 items-center justify-center",
    size: {
      sm: "size-10 [&>span]:text-[0.625rem]",
      md: "size-14",
      lg: "size-20",
    },
    svg: "absolute inset-0 size-full -rotate-90",
    track: "stroke-muted",
    edge: "stroke-primary/90 transition-all duration-500 [stroke-linecap:round]",
    range: "stroke-[color-mix(in_oklab,var(--color-primary)_40%,var(--color-card))] transition-all duration-500 [stroke-linecap:round]",
    value: "text-xs font-medium tabular-nums",
  },
};
// @end

export { classes };

/** Sets a [data-midone="progress"] or [data-midone="progress-circle"] to `value` (of its aria-valuemax). */
export function setProgress(el, value) {
  const max = Number(el.getAttribute("aria-valuemax") || 100);
  const p = Math.round(Math.min(100, Math.max(0, (value / max) * 100)));
  el.setAttribute("aria-valuenow", String(value));
  // A ring moves its edge and its fill together (every circle after the track).
  if (el.dataset.midone === "progress-circle") el.querySelectorAll("circle:not(:first-child)").forEach((c) => c.setAttribute("stroke-dashoffset", String(100 - p)));
  else el.querySelector(":scope > div:last-child > div").style.width = `${p}%`;
  const text = el.querySelector(el.dataset.midone === "progress-circle" ? ":scope > span" : ":scope > div:first-child > span:last-child");
  if (text) text.textContent = `${p}%`;
}
