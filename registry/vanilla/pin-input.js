// Pin Input for plain HTML, Laravel Blade and Django. Copy the markup from pin-input.html (as many
// inputs as boxes), then start each one on the page:
//
//   import { initPinInput } from "./pin-input.js";
//   document.querySelectorAll('[data-midone="pin-input"]').forEach((el) => initPinInput(el, { onComplete: (code) => verify(code) }));
//
// data-type="alphanumeric" takes letters too, data-mask hides what was typed, data-otp offers the
// code a phone receives by text. The form gets the whole code from the hidden input's name.
import * as zag from "@zag-js/pin-input";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes pin-input (written by npm run sync from spec/pin-input.js: change them there)
const classes = {
  root: "grid gap-1.5",
  label: "text-sm font-medium",
  control: "flex items-center gap-2",
  input: "rounded-control border border-input bg-card text-center font-medium tabular-nums shadow-control transition-[box-shadow,border-color] duration-150 ease-out outline-none placeholder:text-muted-foreground/60 focus-visible:ring-3 focus-visible:ring-ring data-complete:border-primary/60 data-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-50",
  size: {
    sm: "size-8 text-sm",
    md: "size-9 text-base",
    lg: "size-11 text-lg",
  },
};
// @end
export { classes };

let count = 0;

/** Starts the pin input in `root`. Returns a function that stops it; its clear() empties it. */
export function initPinInput(root, { onValueChange, onComplete } = {}) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const inputs = [...root.querySelectorAll('[data-midone-part="input"]')];
  const hidden = part("hidden-input");
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-pin-input-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    count: inputs.length,
    defaultValue: root.dataset.value ? root.dataset.value.split("") : undefined,
    type: root.dataset.type || "numeric",
    mask: root.hasAttribute("data-mask"),
    otp: root.hasAttribute("data-otp"),
    disabled: root.hasAttribute("data-disabled"),
    name: hidden?.getAttribute("name") ?? undefined,
    placeholder: "",
    onValueChange: (d) => onValueChange?.(d.valueAsString),
    onValueComplete: (d) => onComplete?.(d.valueAsString),
  });
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    if (part("label")) spreadProps(part("label"), api.getLabelProps());
    spreadProps(part("control"), api.getControlProps());
    inputs.forEach((el, index) => spreadProps(el, api.getInputProps({ index })));
    if (hidden) spreadProps(hidden, api.getHiddenInputProps());
  };
  render();
  service.subscribe(render);
  service.start();
  const stop = () => service.stop();
  stop.clear = () => zag.connect(service.service, normalizeProps).clearValue();
  return stop;
}
