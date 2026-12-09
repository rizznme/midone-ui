// Tabs for plain HTML, Laravel Blade and Django. Copy the markup from tabs.html, then
// start them once:
//
//   import { initTabs } from "./tabs.js";
//   document.querySelectorAll('[data-midone="tabs"]').forEach((el) => initTabs(el));
//
// Each trigger is a <button data-value="...">; the nth trigger shows the nth content.
// data-default-value on the root picks the first tab shown; a trigger can be disabled.
import * as zag from "@zag-js/tabs";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes tabs (written by npm run sync from spec/tabs.js: change them there)
const classes = {
  root: "flex flex-col gap-2.5",
  list: "relative isolate flex w-fit gap-1 rounded-2xl border border-foreground/10 bg-foreground/5 p-1 backdrop-blur-lg dark:bg-background/10",
  indicator: "-z-1 h-(--height) w-(--width) rounded-xl bg-background shadow-md transition-all duration-200 dark:bg-foreground/10",
  trigger: "relative h-9 cursor-pointer rounded-xl px-5 text-sm font-medium opacity-80 outline-none hover:bg-foreground/5 data-selected:opacity-100 data-selected:hover:bg-transparent data-focus-visible:ring-3 data-focus-visible:ring-foreground/15 data-disabled:cursor-not-allowed data-disabled:opacity-40",
  content: "outline-none",
};
// @end

export { classes };

let count = 0;

/** Starts the tabs in `root` (a <div data-midone="tabs">). Returns a function that stops them. */
export function initTabs(root, { onValueChange } = {}) {
  const part = (name) => [...root.querySelectorAll(`[data-midone-part="${name}"]`)];
  const triggers = part("trigger").map((el) => ({ el, value: el.getAttribute("data-value"), disabled: el.hasAttribute("disabled") }));
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-tabs-${++count}`,
    defaultValue: root.dataset.defaultValue ?? triggers[0]?.value,
    onValueChange: (details) => onValueChange?.(details.value),
  });
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    spreadProps(part("list")[0], api.getListProps());
    triggers.forEach(({ el, value, disabled }) => spreadProps(el, api.getTriggerProps(disabled ? { value, disabled } : { value })));
    spreadProps(part("indicator")[0], api.getIndicatorProps());
    part("content").forEach((el, i) => spreadProps(el, api.getContentProps({ value: triggers[i].value })));
  };
  // Parts first, then the machine: it measures and finds them by the ids render() gives them.
  render();
  service.subscribe(render);
  service.start();
  return () => service.stop();
}
