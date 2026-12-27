// Number Input: a number typed or stepped with a minus and a plus (a quantity, a limit). Zag's
// number-input machine keeps it between min and max, steps with the arrow keys and on a held
// press, and formats it for the locale.
export const name = "number-input";

const step = "grid shrink-0 cursor-pointer place-items-center text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3.5";
export const classes = {
  root: "grid gap-1.5",
  label: "text-sm font-medium",
  control: "flex w-full items-stretch overflow-hidden rounded-control border border-input bg-card shadow-control transition-[box-shadow,border-color] duration-150 ease-out focus-within:ring-3 focus-within:ring-ring data-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:opacity-50",
  size: { sm: "h-8 text-xs", md: "h-9 text-sm", lg: "h-10 text-base" },
  input: "min-w-0 flex-1 bg-transparent px-3 text-center tabular-nums outline-none",
  decrement: `${step} border-e border-input`,
  increment: `${step} border-s border-input`,
  // A step button as wide as the field is tall: square.
  stepSize: { sm: "w-8", md: "w-9", lg: "w-10" },
};

export const combinations = (c) => [...Object.values(c.size).map((s) => [c.control, s]), ...Object.values(c.stepSize).flatMap((s) => [[c.decrement, s], [c.increment, s]])];

const minus = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>`;
const plus = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
export const snippets = (c) => `<div data-midone="number-input" class="${c.root}" data-min="1" data-max="20">
  <label data-midone-part="label" class="${c.label}">Seats</label>
  <div data-midone-part="control" class="${c.control} ${c.size.md}">
    <button data-midone-part="decrement-trigger" type="button" class="${c.decrement} ${c.stepSize.md}">${minus}</button>
    <input data-midone-part="input" name="seats" value="5" class="${c.input}" />
    <button data-midone-part="increment-trigger" type="button" class="${c.increment} ${c.stepSize.md}">${plus}</button>
  </div>
</div>`;
