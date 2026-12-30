// Toggle Group for plain HTML, Laravel Blade and Django. Copy the markup from toggle-group.html,
// then start each one on the page:
//
//   import { initToggleGroup } from "./toggle-group.js";
//   document.querySelectorAll('[data-midone="toggle-group"]').forEach((el) => initToggleGroup(el, { onValueChange: ([view]) => show(view) }));
//
// data-value is what starts pressed (comma separated), data-multiple lets several be pressed.
import * as zag from "@zag-js/toggle-group";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes toggle-group (written by npm run sync from spec/toggle-group.js: change them there)
const classes = {
  root: "inline-flex items-center gap-0.5 rounded-control bg-muted p-0.5 data-disabled:opacity-50",
  item: "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-item font-medium whitespace-nowrap text-muted-foreground outline-none transition-[color,background-color,box-shadow] duration-150 ease-out hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring data-[state=on]:bg-card data-[state=on]:text-foreground data-[state=on]:shadow-control disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-3.5 [&_svg]:shrink-0",
  size: {
    sm: "h-6 px-2 text-xs",
    md: "h-7 px-3 text-sm",
    lg: "h-8 px-3.5 text-sm",
  },
};
// @end
export { classes };

let count = 0;

/** Starts the toggle group in `root`. Returns a function that stops it. */
export function initToggleGroup(root, { onValueChange } = {}) {
  const items = [...root.querySelectorAll('[data-midone-part="item"]')].map((el) => ({ el, value: el.dataset.value, disabled: el.hasAttribute("disabled") }));
  const multiple = root.hasAttribute("data-multiple");
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-toggle-group-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    defaultValue: root.dataset.value ? root.dataset.value.split(",") : [],
    multiple,
    deselectable: multiple,
    disabled: root.hasAttribute("data-disabled"),
    onValueChange: (d) => onValueChange?.(d.value),
  });
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    items.forEach(({ el, value, disabled }) => spreadProps(el, api.getItemProps({ value, disabled })));
  };
  render();
  service.subscribe(render);
  service.start();
  return () => service.stop();
}
