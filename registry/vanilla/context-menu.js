// Context Menu for plain HTML, Laravel Blade and Django. Copy the markup from context-menu.html
// (its list is written like menu.html's), then start it:
//
//   import { initContextMenu } from "./context-menu.js";
//   initContextMenu(el, { onSelect: (value) => console.log(value) });
//
// A right click (or a long press) on the data-midone-part="trigger" area opens it at the pointer.
import * as zag from "@zag-js/menu";
import { normalizeProps, spreadProps } from "@zag-js/vanilla";
import { menuLevel, menuState, renderLevel, startLevel } from "./menu.js";

// @midone-classes context-menu (written by npm run sync from spec/context-menu.js: change them there)
const classes = {
  trigger: "[-webkit-touch-callout:none]",
};
// @end

export { classes };

/** Starts the context menu in `root` (a <div data-midone="context-menu">). Returns a function that
 *  stops it; its setDisabled(off) lets the browser's own menu show instead. */
export function initContextMenu(root, { onSelect, onCheckedChange, onPickedChange, placement = "bottom-start" } = {}) {
  const area = root.querySelector(':scope > [data-midone-part="trigger"]');
  const state = menuState({ onSelect, onCheckedChange, onPickedChange }, () => render());
  const level = menuLevel(root.querySelector(':scope > [data-midone-part="positioner"]'), state, { placement, gutter: 4 }, root.id);
  root.removeAttribute("data-midone");
  area.setAttribute("data-midone", "context-menu");
  let disabled = false;
  // A right click inside the area that a menu nearer the pointer answered is left alone: this
  // listener comes before the one Zag adds, so it can stop it.
  area.addEventListener("contextmenu", (event) => { if (event.defaultPrevented || disabled) event.stopImmediatePropagation(); });
  const render = () => {
    if (!disabled) spreadProps(area, zag.connect(level.service.service, normalizeProps).getContextTriggerProps());
    renderLevel(level, state);
  };
  render();
  const stop = startLevel(level, render);
  stop.setDisabled = (off) => {
    disabled = off;
    if (off) zag.connect(level.service.service, normalizeProps).setOpen(false);
  };
  return stop;
}
