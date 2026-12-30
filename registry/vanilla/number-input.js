// Number Input for plain HTML, Laravel Blade and Django. Copy the markup from number-input.html,
// then start each one on the page:
//
//   import { initNumberInput } from "./number-input.js";
//   document.querySelectorAll('[data-midone="number-input"]').forEach((el) => initNumberInput(el, { onValueChange: (n) => save(n) }));
//
// data-min, data-max and data-step bound it; the input's value is where it starts, its name what
// the form sends.
import * as zag from "@zag-js/number-input";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes number-input (written by npm run sync from spec/number-input.js: change them there)
const classes = {
  root: "grid gap-1.5",
  label: "text-sm font-medium",
  control: "flex w-full items-stretch overflow-hidden rounded-control border border-input bg-card shadow-control transition-[box-shadow,border-color] duration-150 ease-out focus-within:ring-3 focus-within:ring-ring data-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:opacity-50",
  size: {
    sm: "h-8 text-xs",
    md: "h-9 text-sm",
    lg: "h-10 text-base",
  },
  input: "min-w-0 flex-1 bg-transparent px-3 text-center tabular-nums outline-none",
  decrement: "grid shrink-0 cursor-pointer place-items-center text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3.5 border-e border-input",
  increment: "grid shrink-0 cursor-pointer place-items-center text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3.5 border-s border-input",
  stepSize: {
    sm: "w-8",
    md: "w-9",
    lg: "w-10",
  },
};
// @end
export { classes };

let count = 0;
const num = (v) => (v === undefined || v === "" ? undefined : Number(v));

/** Starts the number input in `root`. Returns a function that stops it. */
export function initNumberInput(root, { onValueChange, formatOptions } = {}) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const input = part("input");
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-number-input-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    defaultValue: input.getAttribute("value") ?? undefined,
    min: num(root.dataset.min),
    max: num(root.dataset.max),
    step: num(root.dataset.step),
    formatOptions,
    disabled: root.hasAttribute("data-disabled"),
    name: input.getAttribute("name") ?? undefined,
    onValueChange: (d) => onValueChange?.(d.valueAsNumber),
  });
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    if (part("label")) spreadProps(part("label"), api.getLabelProps());
    spreadProps(part("control"), api.getControlProps());
    spreadProps(input, api.getInputProps());
    spreadProps(part("decrement-trigger"), api.getDecrementTriggerProps());
    spreadProps(part("increment-trigger"), api.getIncrementTriggerProps());
  };
  render();
  service.subscribe(render);
  service.start();
  return () => service.stop();
}
