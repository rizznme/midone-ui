// Menubar for plain HTML, Laravel Blade and Django. Copy the markup from menubar.html (each list is
// written like menu.html's), then start it:
//
//   import { initMenubar } from "./menubar.js";
//   initMenubar(el, { onSelect: (value) => console.log(value) });
//
// One menu opens on a click; while it is open the others open on hover, and the left and right
// arrows go along the bar.
import * as zag from "@zag-js/menu";
import { normalizeProps, spreadProps } from "@zag-js/vanilla";
import { menuLevel, menuState, renderLevel, startLevel } from "./menu.js";

// @midone-classes menubar (written by npm run sync from spec/menubar.js: change them there)
const classes = {
  root: "flex h-10 items-center gap-0.5",
  trigger: "flex h-8 cursor-default items-center rounded-control px-2.5 text-sm font-medium outline-none select-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring data-[state=open]:bg-accent",
};
// @end

export { classes };

/** Starts the menubar in `root` (a <div data-midone="menubar">). Returns a function that stops it. */
export function initMenubar(root, { onSelect, onCheckedChange, onPickedChange } = {}) {
  root.setAttribute("role", "menubar");
  const state = menuState({ onSelect, onCheckedChange, onPickedChange }, () => render());
  // Which menu is open: one at a time, and once one is, the others open on hover.
  let open = -1;
  const menus = [...root.querySelectorAll(':scope > [data-midone-part="menu"]')].map((el, i) => {
    const trigger = el.querySelector(':scope > [data-midone-part="trigger"]');
    const level = menuLevel(el.querySelector(':scope > [data-midone-part="positioner"]'), state, { placement: "bottom-start", gutter: 4 });
    level.service.updateProps({ onOpenChange: (d) => setOpen(i, d.open) });
    trigger.addEventListener("pointerenter", () => open !== -1 && open !== i && setOpen(i, true));
    // Left and right go along the bar (mirrored right to left), except the key that opens a submenu.
    el.addEventListener("keydown", (event) => {
      const rtl = getComputedStyle(event.target).direction === "rtl";
      if (event.key === (rtl ? "ArrowLeft" : "ArrowRight") && event.target.getAttribute("aria-haspopup") === "menu") return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      event.stopPropagation();
      setOpen((i + ((event.key === "ArrowLeft") !== rtl ? -1 : 1) + count) % count, true);
    }, { capture: true });
    return { trigger, level };
  });
  const count = menus.length;
  const setOpen = (i, on) => {
    open = on ? i : open === i ? -1 : open;
    menus.forEach((m, k) => m.level.service.updateProps({ open: k === open }));
  };
  const render = () => {
    for (const { trigger, level } of menus) {
      spreadProps(trigger, zag.connect(level.service.service, normalizeProps).getTriggerProps());
      trigger.setAttribute("role", "menuitem");
      renderLevel(level, state);
    }
  };
  render();
  const stops = menus.map((m) => startLevel(m.level, render));
  return () => stops.forEach((s) => s());
}
