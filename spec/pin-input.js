// Pin Input: a code typed one character a box (a sign-in code, a PIN). Zag's pin-input machine
// moves the focus along, takes a pasted code whole and goes back on Backspace.
export const name = "pin-input";

const box = "rounded-control border border-input bg-card text-center font-medium tabular-nums shadow-control transition-[box-shadow,border-color] duration-150 ease-out outline-none placeholder:text-muted-foreground/60 focus-visible:ring-3 focus-visible:ring-ring data-complete:border-primary/60 data-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-50";
export const classes = {
  root: "grid gap-1.5",
  label: "text-sm font-medium",
  control: "flex items-center gap-2",
  input: box,
  // A box as tall as a field of the same size, and square.
  size: { sm: "size-8 text-sm", md: "size-9 text-base", lg: "size-11 text-lg" },
};

export const combinations = (c) => Object.values(c.size).map((s) => [c.input, s]);

export const snippets = (c) => `<div data-midone="pin-input" class="${c.root}" data-count="6">
  <label data-midone-part="label" class="${c.label}">Sign-in code</label>
  <div data-midone-part="control" class="${c.control}">
${Array.from({ length: 6 }, (_, i) => `    <input data-midone-part="input" data-index="${i}" class="${c.input} ${c.size.md}" />`).join("\n")}
  </div>
  <input data-midone-part="hidden-input" name="code" />
</div>`;
