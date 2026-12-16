// Switch: a track and a thumb that slides; Zag's switch machine does the rest.
export const name = "switch";

export const classes = {
  root: "inline-flex items-center gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
  control: "relative block shrink-0 rounded-full border border-input bg-muted transition data-[state=checked]:border-primary data-[state=checked]:bg-primary data-focus-visible:ring-3 data-focus-visible:ring-ring",
  // Sized to sit beside text and fields at their scale: md as tall as a checkbox row's text
  // line (20px), sm a step under. The old 24x48 track outweighed the controls around it.
  size: { sm: "h-4 w-7", md: "h-5 w-9" },
  thumb: "absolute inset-y-0 start-0 block w-1/2 transition-all data-[state=checked]:start-1/2 before:absolute before:inset-0.5 before:rounded-full before:bg-card before:shadow-control dark:not-data-[state=checked]:before:bg-foreground data-[state=checked]:before:bg-primary-foreground",
  label: "select-none",
};

export const combinations = (c) => Object.values(c.size).map((s) => [c.control, s]);

export const snippets = (c) =>
  Object.entries(c.size)
    .map(([k, s]) => `<label data-midone="switch" class="${c.root}">
  <input data-midone-part="input" name="autopilot" />
  <span data-midone-part="control" class="${c.control} ${s}"><span data-midone-part="thumb" class="${c.thumb}"></span></span>
  <span data-midone-part="label" class="${c.label}">Autopilot (${k})</span>
</label>`)
    .join("\n\n");
