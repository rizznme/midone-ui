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
  root: "flex flex-col gap-3",
  list: "relative isolate flex h-9 w-fit max-w-full items-center gap-0.5 overflow-x-auto rounded-control bg-muted/60 p-[3px] [scrollbar-width:none]",
  indicator: "-z-1 h-(--height) w-(--width) rounded-item bg-card shadow-control ring-1 ring-input transition-all duration-250 ease-out dark:bg-input",
  trigger: "relative h-full shrink-0 cursor-pointer rounded-item px-3 text-sm whitespace-nowrap font-medium text-muted-foreground outline-none hover:text-foreground data-selected:text-foreground data-focus-visible:ring-3 data-focus-visible:ring-ring data-disabled:cursor-not-allowed data-disabled:opacity-50",
  content: "outline-none transition-[opacity,translate] duration-200 ease-out starting:translate-y-1 starting:opacity-0",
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
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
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
