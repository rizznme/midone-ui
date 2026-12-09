// Progress: a bar, or a ring, that fills to a value. The bar is drawn like the charts'
// slices: a light fill inside a fine line.
export const name = "progress";

export const classes = {
  root: "flex w-full flex-col gap-2",
  head: "flex items-center justify-between text-xs",
  label: "font-medium",
  value: "text-muted-foreground tabular-nums",
  track: "h-2 w-full overflow-hidden rounded-full bg-muted",
  range: "h-full rounded-full border border-primary/90 bg-primary/40 transition-all duration-500",
  circle: {
    root: "relative inline-flex shrink-0 items-center justify-center",
    size: { sm: "size-10 [&>span]:text-[0.625rem]", md: "size-14", lg: "size-20" },
    svg: "absolute inset-0 size-full -rotate-90",
    track: "stroke-muted",
    // Drawn like the bar: a fine line (edge, a little wider) under a light fill (range).
    edge: "stroke-primary/90 transition-all duration-500 [stroke-linecap:round]",
    range: "stroke-[color-mix(in_oklab,var(--color-primary)_40%,var(--color-card))] transition-all duration-500 [stroke-linecap:round]",
    value: "text-xs font-medium tabular-nums",
  },
};

export const combinations = () => [];

export const snippets = (c) => `<!-- progress: set aria-valuenow and the bar's width together -->
<div data-midone="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" aria-label="Upload" class="${c.root}">
  <div class="${c.head}"><span class="${c.label}">Upload</span><span class="${c.value}">64%</span></div>
  <div class="${c.track}"><div class="${c.range}" style="width: 64%"></div></div>
</div>

<!-- progress ring: stroke-dashoffset is 100 - the percentage, on the edge and the range -->
<div data-midone="progress-circle" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="64" class="${c.circle.root} ${c.circle.size.md}">
  <svg viewBox="0 0 36 36" class="${c.circle.svg}">
    <circle cx="18" cy="18" r="15.915" fill="none" stroke-width="3" class="${c.circle.track}" />
    <circle cx="18" cy="18" r="15.915" fill="none" stroke-width="3" stroke-dasharray="100" stroke-dashoffset="36" class="${c.circle.edge}" />
    <circle cx="18" cy="18" r="15.915" fill="none" stroke-width="2" stroke-dasharray="100" stroke-dashoffset="36" class="${c.circle.range}" />
  </svg>
  <span class="${c.circle.value}">64%</span>
</div>`;
