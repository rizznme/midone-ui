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
  root: "group/switch inline-flex items-center gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
  control: "relative block shrink-0 rounded-full border border-input bg-muted transition-[background-color,border-color,box-shadow] duration-200 ease-out data-[state=checked]:border-primary data-[state=checked]:bg-primary data-focus-visible:ring-3 data-focus-visible:ring-ring",
  size: {
    sm: "h-4 w-7",
    md: "h-5 w-9",
  },
  thumb: "absolute inset-y-0 start-0 block w-1/2 transition-[inset-inline-start] duration-300 ease-spring data-[state=checked]:start-1/2 before:absolute before:inset-0.5 before:rounded-full before:transition-[scale,background-color] before:duration-150 before:ease-out group-active/switch:before:scale-x-[1.18] before:bg-card before:shadow-control dark:not-data-[state=checked]:before:bg-foreground data-[state=checked]:before:bg-primary-foreground",
  label: "select-none",
};
// @end

let count = 0;

/** Starts the switch in `root` (a <label data-midone="switch">). Returns a function that stops it;
 *  its setChecked(true | false) turns it from code (several at once, say), and
 *  setDisabled(true | false) rests it or wakes it. */
export function initSwitch(root, { onCheckedChange } = {}) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const input = part("input");
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-switch-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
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
  // Straight to the machine, the form's input set by hand, as the checkbox does.
  const stop = () => service.stop();
  stop.setChecked = (value) => {
    if (zag.connect(service.service, normalizeProps).checked === value) return;
    service.send({ type: "CHECKED.SET", checked: value, isTrusted: true });
    input.checked = value;
  };
  stop.setDisabled = (value) => service.updateProps({ disabled: value });
  return stop;
}
