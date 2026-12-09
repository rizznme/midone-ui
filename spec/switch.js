// Switch: a track and a thumb that slides; Zag's switch machine does the rest.
export const name = "switch";

export const classes = {
  root: "inline-flex items-center gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
  control: "relative block shrink-0 rounded-full border border-foreground/10 bg-foreground/5 transition dark:bg-foreground/10 data-[state=checked]:bg-foreground/30 data-focus-visible:ring-3 data-focus-visible:ring-foreground/15",
  size: { sm: "h-5 w-10", md: "h-6 w-12" },
  thumb: "absolute inset-y-0 start-0 block w-1/2 transition-all data-[state=checked]:start-1/2 before:absolute before:inset-0.5 before:rounded-full before:bg-background before:shadow-md dark:before:bg-foreground/40",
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
