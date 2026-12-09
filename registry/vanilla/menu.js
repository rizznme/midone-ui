// Menu for plain HTML, Laravel Blade and Django. Copy the markup from menu.html, then
// start every menu once, saying what picking an item does:
//
//   import { initMenu } from "./menu.js";
//   document.querySelectorAll('[data-midone="menu"]').forEach((el) =>
//     initMenu(el, { onSelect: (value) => console.log(value) }));
//
// Each item is a data-midone-part="item" with its data-value; data-disabled turns one off.
import * as zag from "@zag-js/menu";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes menu (written by npm run sync from spec/menu.js: change them there)
const classes = {
  positioner: "z-50",
  content: "min-w-48 rounded-2xl border border-foreground/10 bg-background p-1.5 shadow-xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
  item: "flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 outline-none select-none data-highlighted:bg-foreground/5 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  shortcut: "ms-auto ps-4 text-xs opacity-50",
  separator: "my-1.5 border-foreground/10",
};
// @end

export { classes };

let count = 0;

/** Starts the menu in `root` (a <div data-midone="menu">). Returns a function that stops it. */
export function initMenu(root, { onSelect } = {}) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-menu-${++count}`,
    onSelect: (details) => onSelect?.(details.value),
  });
  const content = part("content");
  root.removeAttribute("data-midone");
  content.setAttribute("data-midone", "menu");
  const items = [...root.querySelectorAll('[data-midone-part="item"]')].map((el) => ({ el, value: el.dataset.value, disabled: el.hasAttribute("data-disabled") }));
  const separators = [...root.querySelectorAll('[data-midone-part="separator"]')];
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(part("trigger"), api.getTriggerProps());
    spreadProps(part("positioner"), api.getPositionerProps());
    spreadProps(content, api.getContentProps());
    for (const { el, value, disabled } of items) spreadProps(el, api.getItemProps(disabled ? { value, disabled } : { value }));
    for (const el of separators) spreadProps(el, api.getSeparatorProps());
  };
  render();
  service.subscribe(render);
  service.start();
  return () => service.stop();
}
