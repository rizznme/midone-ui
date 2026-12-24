// Slider: drag a thumb (or two, for a range) along a track.
export const name = "slider";

export const classes = {
  root: "flex w-full flex-col gap-3 data-disabled:opacity-50",
  head: "flex items-center justify-between text-xs",
  label: "font-medium",
  valueText: "text-muted-foreground tabular-nums",
  control: "relative flex h-4 items-center",
  track: "relative h-1 w-full overflow-hidden rounded-full bg-muted",
  range: "absolute h-full rounded-full bg-primary",
  thumb: "size-3.5 cursor-grab rounded-full border-2 border-primary bg-card shadow-control outline-none transition-[scale,box-shadow] duration-150 ease-out hover:scale-110 data-dragging:scale-125 data-dragging:cursor-grabbing data-focus-visible:ring-3 data-focus-visible:ring-ring",
};

export const combinations = () => [];

export const snippets = (c) => `<!-- slider: one thumb per value. On the root: data-min, data-max, data-step,
     data-default-value="40" (or "20 80" for a range). The hidden inputs carry it in a form; name them. -->
<div data-midone="slider" data-default-value="40" class="${c.root}">
  <div class="${c.head}"><label data-midone-part="label" class="${c.label}">Volume</label><output data-midone-part="value-text" class="${c.valueText}"></output></div>
  <div data-midone-part="control" class="${c.control}">
    <div data-midone-part="track" class="${c.track}"><div data-midone-part="range" class="${c.range}"></div></div>
    <div data-midone-part="thumb" class="${c.thumb}"><input data-midone-part="input" name="volume" /></div>
  </div>
</div>`;
