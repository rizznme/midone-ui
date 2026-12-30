// Select for plain HTML, Laravel Blade and Django. Copy the markup from select.html,
// then start every select once:
//
//   import { initSelect } from "./select.js";
//   document.querySelectorAll('[data-midone="select"]').forEach((el) => initSelect(el));
//
// Options are data-midone-part="item" elements with a data-value (data-disabled turns one
// off). On the root: data-placeholder, data-default-value, data-disabled. The hidden
// <select> takes the name the form sends it under; its <option>s are written for you.
// Without the label part (its label sits beside it, in a settings row), give the trigger an
// aria-label: a combobox takes its name from a label, never from the value it shows.
import * as zag from "@zag-js/select";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes select (written by npm run sync from spec/select.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-2",
  label: "font-medium",
  control: "relative",
  trigger: "flex w-full cursor-pointer items-center gap-2 rounded-control border border-input bg-card px-3 text-start shadow-control transition-shadow outline-none focus-visible:ring-3 focus-visible:ring-ring data-placeholder-shown:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50",
  size: {
    sm: "h-8 text-xs",
    md: "h-9 text-sm",
    lg: "h-10 text-base",
    xl: "h-12 text-lg",
  },
  valueText: "flex-1 truncate",
  indicator: "flex shrink-0 text-muted-foreground transition-[rotate] duration-200 ease-out data-[state=open]:rotate-180 [&>svg]:size-4",
  positioner: "z-50",
  content: "max-h-72 min-w-(--reference-width) overflow-y-auto p-1.5 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  item: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
  itemText: "flex-1",
  itemIndicator: "flex text-primary [&>svg]:size-3.5",
};
// @end

export { classes };

let count = 0;

/** Starts the select in `root` (a <div data-midone="select">). Returns a function that stops it;
 *  its setValue(value) picks that item from code (undoing an edit, say). */
export function initSelect(root, { onValueChange } = {}) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const nodes = [...root.querySelectorAll('[data-midone-part="item"]')];
  const items = nodes.map((el) => {
    const item = { value: el.dataset.value, label: el.querySelector('[data-midone-part="item-text"]').textContent.trim() };
    if (el.hasAttribute("data-disabled")) item.disabled = true;
    return item;
  });
  const hidden = part("hidden-select");
  hidden.innerHTML = items.map((i) => `<option value="${i.value}"></option>`).join("");
  hidden.querySelectorAll("option").forEach((o, i) => (o.textContent = items[i].label));
  const placeholder = root.dataset.placeholder ?? "Select";
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-select-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    // Fixed, so a list opened inside a scrolling dialog or sheet isn't cut off by it.
    positioning: { strategy: "fixed" },
    collection: zag.collection({ items }),
    defaultValue: root.dataset.defaultValue ? [root.dataset.defaultValue] : undefined,
    name: hidden.getAttribute("name") ?? undefined,
    disabled: root.hasAttribute("data-disabled"),
    onValueChange: (details) => onValueChange?.(details.value[0] ?? null),
  });
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    if (part("label")) spreadProps(part("label"), api.getLabelProps());
    spreadProps(part("control"), api.getControlProps());
    spreadProps(part("trigger"), api.getTriggerProps());
    const valueText = part("value-text");
    spreadProps(valueText, api.getValueTextProps());
    const text = api.valueAsString || placeholder;
    if (valueText.textContent !== text) valueText.textContent = text;
    spreadProps(part("indicator"), api.getIndicatorProps());
    spreadProps(part("positioner"), api.getPositionerProps());
    spreadProps(part("content"), api.getContentProps());
    nodes.forEach((el, i) => {
      const item = items[i];
      spreadProps(el, api.getItemProps({ item }));
      spreadProps(el.querySelector('[data-midone-part="item-text"]'), api.getItemTextProps({ item }));
      spreadProps(el.querySelector('[data-midone-part="item-indicator"]'), api.getItemIndicatorProps({ item }));
    });
    spreadProps(hidden, api.getHiddenSelectProps());
  };
  render();
  service.subscribe(render);
  service.start();
  const stop = () => service.stop();
  stop.setValue = (value) => zag.connect(service.service, normalizeProps).setValue(value == null ? [] : [value]);
  return stop;
}
