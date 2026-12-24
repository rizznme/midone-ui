// Progress for plain HTML, Laravel Blade and Django: copy the markup from progress.html.
// To move it later: setProgress(el, 80) for a bar or a ring.

// @midone-classes progress (written by npm run sync from spec/progress.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-2",
  head: "flex items-center justify-between text-xs",
  label: "font-medium",
  value: "text-muted-foreground tabular-nums",
  track: "h-1.5 w-full overflow-hidden rounded-full bg-foreground/10",
  range: "h-full rounded-full bg-primary/70 transition-all duration-500 ease-out",
  circle: {
    root: "relative inline-flex shrink-0 items-center justify-center",
    size: {
      sm: "size-10 [&>span]:text-[0.625rem]",
      md: "size-14",
      lg: "size-20",
    },
    svg: "absolute inset-0 size-full -rotate-90",
    track: "stroke-foreground/10",
    range: "stroke-primary/70 transition-all duration-500 ease-out [stroke-linecap:round]",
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
  // A ring moves its fill (the circle after the track).
  if (el.dataset.midone === "progress-circle") el.querySelectorAll("circle:not(:first-child)").forEach((c) => c.setAttribute("stroke-dashoffset", String(100 - p)));
  else el.querySelector(":scope > div:last-child > div").style.width = `${p}%`;
  const text = el.querySelector(el.dataset.midone === "progress-circle" ? ":scope > span" : ":scope > div:first-child > span:last-child");
  if (text) text.textContent = `${p}%`;
}
