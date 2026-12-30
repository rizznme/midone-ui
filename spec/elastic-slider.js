// Elastic Slider: one value dragged along a track that stretches like rubber past its ends and
// springs back, with a tag over the thumb that sways with the drag (registry/core/elastic-slider.ts
// draws and moves it).
export const name = "elastic-slider";

export const classes = {
  root: "flex w-full flex-col gap-3 select-none data-disabled:pointer-events-none data-disabled:opacity-50",
  head: "flex items-center justify-between text-xs",
  label: "font-medium",
  // Steps aside while the tag over the thumb shows the same number.
  value: "text-muted-foreground tabular-nums transition-opacity duration-150 data-hidden:opacity-0",
  // The track is a little taller than it looks, so it is easy to catch.
  control: "relative flex h-6 touch-none items-center",
  track: "relative h-1.5 w-full rounded-full bg-muted",
  range: "absolute inset-y-0 start-0 rounded-full bg-primary",
  thumb: "absolute top-1/2 size-4 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 cursor-grab rounded-full border-2 border-primary bg-card shadow-control outline-none transition-[scale,box-shadow] duration-150 ease-out hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring data-dragging:scale-125 data-dragging:cursor-grabbing",
  // The tag over the thumb, shown while it is dragged or has focus; it hangs from its bottom point.
  tag: "pointer-events-none absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 origin-bottom rounded-item bg-foreground px-2 py-0.5 text-xs font-medium whitespace-nowrap text-background tabular-nums opacity-0 transition-opacity duration-150 data-shown:opacity-100",
};

export const snippets = (c) => `<!-- elastic-slider: data-label, data-value, data-min, data-max, data-step (and data-suffix, data-name),
     then initElasticSlider(el); .update({ value }) moves it, onValueChange hears it. -->
<div data-midone="elastic-slider" data-label="Volume" data-value="64" data-suffix="%" class="${c.root}"></div>`;
