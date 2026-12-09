// Switch for plain HTML, Laravel Blade and Django. Copy the markup from switch.html,
// then start every switch on the page once:
//
//   import { initSwitch } from "./switch.js";
//   document.querySelectorAll('[data-midone="switch"]').forEach((el) => initSwitch(el));
//
// Set it up as you would a checkbox, on its <input>: name, value, checked, disabled.
// Listen to it: initSwitch(el, { onCheckedChange: (checked) => ... }).
import * as zag from "@zag-js/switch";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes switch (written by npm run sync from spec/switch.js: change them there)
const classes = {
  root: "inline-flex items-center gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
  control: "relative block shrink-0 rounded-full border border-foreground/10 bg-foreground/5 transition dark:bg-foreground/10 data-[state=checked]:bg-foreground/30 data-focus-visible:ring-3 data-focus-visible:ring-foreground/15",
  size: {
    sm: "h-5 w-10",
    md: "h-6 w-12",
  },
  thumb: "absolute inset-y-0 start-0 block w-1/2 transition-all data-[state=checked]:start-1/2 before:absolute before:inset-0.5 before:rounded-full before:bg-background before:shadow-md dark:before:bg-foreground/40",
  label: "select-none",
};
// @end

let count = 0;

/** Starts the switch in `root` (a <label data-midone="switch">). Returns a function that stops it. */
export function initSwitch(root, { onCheckedChange } = {}) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const input = part("input");
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-switch-${++count}`,
    defaultChecked: input.hasAttribute("checked"),
    disabled: input.hasAttribute("disabled"),
    name: input.getAttribute("name") ?? undefined,
    value: input.getAttribute("value") ?? undefined,
    onCheckedChange: (details) => onCheckedChange?.(details.checked),
  });
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    spreadProps(part("input"), api.getHiddenInputProps());
    spreadProps(part("control"), api.getControlProps());
    spreadProps(part("thumb"), api.getThumbProps());
    if (part("label")) spreadProps(part("label"), api.getLabelProps());
  };
  // Parts first, then the machine: it measures and finds them by the ids render() gives them.
  render();
  service.subscribe(render);
  service.start();
  return () => service.stop();
}
