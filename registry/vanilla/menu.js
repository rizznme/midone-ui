// Menu for plain HTML, Laravel Blade and Django. Copy the markup from menu.html, then
// start every menu once, saying what picking an item does:
//
//   import { initMenu } from "./menu.js";
//   document.querySelectorAll('[data-midone="menu"]').forEach((el) =>
//     initMenu(el, { onSelect: (value) => console.log(value) }));
//
// Each item is a data-midone-part="item" with its data-value; data-disabled turns one off.
// A checkbox item has data-type="checkbox" (data-checked when ticked) and a
// data-midone-part="indicator" inside; onCheckedChange gets the ticked values. An icon is an
// <svg> in a span with classes.icon before the label, and a header is a div with
// classes.header first in the content: both are plain markup, nothing to start.
import * as zag from "@zag-js/menu";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes menu (written by npm run sync from spec/menu.js: change them there)
const classes = {
  positioner: "z-50",
  content: "min-w-48 p-1.5 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  item: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
  shortcut: "ms-auto ps-4 text-xs text-muted-foreground",
  icon: "flex size-4 shrink-0 items-center justify-center text-muted-foreground [&>svg]:size-4",
  header: "mb-1.5 border-b border-border px-2.5 pt-1.5 pb-2.5",
  separator: "my-1.5 border-border",
  check: "flex size-4 shrink-0 items-center justify-center rounded-[5px] border border-input bg-card text-primary-foreground in-data-[state=checked]:border-primary in-data-[state=checked]:bg-primary [&_svg]:size-3",
};
// @end

export { classes };

let count = 0;

/** Starts the menu in `root` (a <div data-midone="menu">). Returns a function that stops it;
 *  its setChecked(values) sets which checkbox items are ticked from code (a "clear filters"). */
export function initMenu(root, { onSelect, onCheckedChange } = {}) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-menu-${++count}`,
    // Fixed, so a list opened inside a scrolling dialog or sheet isn't cut off by it.
    positioning: { strategy: "fixed" },
    onSelect: (details) => onSelect?.(details.value),
  });
  const content = part("content");
  root.removeAttribute("data-midone");
  content.setAttribute("data-midone", "menu");
  const items = [...root.querySelectorAll('[data-midone-part="item"]')].map((el) => ({ el, value: el.dataset.value, disabled: el.hasAttribute("data-disabled"), checkbox: el.dataset.type === "checkbox" }));
  let ticked = items.filter((i) => i.checkbox && i.el.hasAttribute("data-checked")).map((i) => i.value);
  // The markup's own markers go: from here on Zag writes the item's state.
  for (const i of items) if (i.checkbox) { i.el.removeAttribute("data-type"); i.el.removeAttribute("data-checked"); }
  const tick = (value, on) => {
    ticked = on ? [...ticked, value] : ticked.filter((v) => v !== value);
    onCheckedChange?.(ticked);
    render();
  };
  const separators = [...root.querySelectorAll('[data-midone-part="separator"]')];
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(part("trigger"), api.getTriggerProps());
    spreadProps(part("positioner"), api.getPositionerProps());
    spreadProps(content, api.getContentProps());
    for (const { el, value, disabled, checkbox } of items) {
      if (!checkbox) { spreadProps(el, api.getItemProps(disabled ? { value, disabled } : { value })); continue; }
      const option = { type: "checkbox", value, disabled, closeOnSelect: false, checked: ticked.includes(value), onCheckedChange: (on) => tick(value, on) };
      spreadProps(el, api.getOptionItemProps(option));
      spreadProps(el.querySelector('[data-midone-part="indicator"]'), api.getItemIndicatorProps(option));
    }
    for (const el of separators) spreadProps(el, api.getSeparatorProps());
  };
  render();
  service.subscribe(render);
  service.start();
  const stop = () => service.stop();
  stop.setChecked = (values) => {
    ticked = [...values];
    render();
  };
  return stop;
}
