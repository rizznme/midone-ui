// Menu for plain HTML, Laravel Blade and Django. Copy the markup from menu.html, then
// start every menu once, saying what picking an item does:
//
//   import { initMenu } from "./menu.js";
//   document.querySelectorAll('[data-midone="menu"]').forEach((el) =>
//     initMenu(el, { onSelect: (value) => console.log(value) }));
//
// Each item is a data-midone-part="item" with its data-value; data-disabled turns one off.
// A checkbox item has data-type="checkbox" (data-checked when ticked) and a
// data-midone-part="indicator" inside; onCheckedChange gets the ticked values. A radio item has
// data-type="radio" and a data-name (data-checked on the picked one); onPickedChange gets the
// picked value of each name. An item with data-type="submenu" opens the positioner written right
// after it. An icon is an <svg> in a span with classes.icon before the label, a label is a div with
// classes.label, and a header is a div with classes.header first in the content: plain markup.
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
  radio: "flex size-4 shrink-0 items-center justify-center rounded-full border border-input bg-card in-data-[state=checked]:border-primary in-data-[state=checked]:bg-primary",
  dot: "size-1.5 rounded-full bg-primary-foreground",
  label: "px-2.5 pt-1.5 pb-1 text-xs font-medium text-muted-foreground",
  subtrigger: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50 data-[state=open]:bg-accent",
  chevron: "ms-auto size-4 shrink-0 text-muted-foreground rtl:-scale-x-100",
};
// @end

export { classes };

let count = 0;

/** Reads one level of a menu from its positioner (its items, and its submenus' levels) and makes
 *  its machine. Context Menu and Menubar build their lists with it too. */
export function menuLevel(positioner, state, positioning = {}, id) {
  const content = positioner.querySelector(':scope > [data-midone-part="content"]');
  content.setAttribute("data-midone", "menu");
  const service = new VanillaMachine(zag.machine, {
    id: id || `midone-menu-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    // Fixed, so a list opened inside a scrolling dialog or sheet isn't cut off by it.
    positioning: { strategy: "fixed", ...positioning },
    onSelect: (details) => state.select(details.value),
  });
  const level = { service, positioner, content, items: [], separators: [], subs: [] };
  const children = [...content.children];
  for (let i = 0; i < children.length; i++) {
    const el = children[i];
    const part = el.dataset.midonePart;
    if (part === "separator") level.separators.push(el);
    if (part !== "item") continue;
    const type = el.dataset.type;
    const value = el.dataset.value;
    const disabled = el.hasAttribute("data-disabled");
    // The markup's own markers go: from here on Zag writes the item's state.
    el.removeAttribute("data-type");
    if (type === "submenu") {
      level.subs.push({ el, level: menuLevel(children[++i], state, { placement: "right-start", gutter: 4 }) });
    } else if (type === "checkbox") {
      if (el.hasAttribute("data-checked") && !state.ticked.includes(value)) state.ticked.push(value);
      el.removeAttribute("data-checked");
      level.items.push({ el, value, disabled, kind: "checkbox" });
    } else if (type === "radio") {
      const name = el.dataset.name;
      if (el.hasAttribute("data-checked")) state.picked[name] = value;
      el.removeAttribute("data-checked");
      el.removeAttribute("data-name");
      level.items.push({ el, value, disabled, kind: "radio", name });
    } else level.items.push({ el, value, disabled, kind: "item" });
  }
  return level;
}

/** Writes a level's state into its markup, and its submenus'. */
export function renderLevel(level, state) {
  const api = zag.connect(level.service.service, normalizeProps);
  spreadProps(level.positioner, api.getPositionerProps());
  spreadProps(level.content, api.getContentProps());
  for (const { el, value, disabled, kind, name } of level.items) {
    if (kind === "item") { spreadProps(el, api.getItemProps(disabled ? { value, disabled } : { value })); continue; }
    const checked = kind === "checkbox" ? state.ticked.includes(value) : state.picked[name] === value;
    const option = { type: kind, value, disabled, closeOnSelect: false, checked, onCheckedChange: (on) => (kind === "checkbox" ? state.tick(value, on) : on && state.pick(name, value)) };
    spreadProps(el, api.getOptionItemProps(option));
    spreadProps(el.querySelector('[data-midone-part="indicator"]'), api.getItemIndicatorProps({ value, checked }));
  }
  for (const el of level.separators) spreadProps(el, api.getSeparatorProps());
  for (const sub of level.subs) {
    spreadProps(sub.el, api.getTriggerItemProps(zag.connect(sub.level.service.service, normalizeProps)));
    renderLevel(sub.level, state);
  }
}

/** Starts a level's machines (after its first render: Zag finds its parts by id) and ties each
 *  submenu to its parent. `render` draws the whole menu again; returns what stops them. */
export function startLevel(level, render) {
  const services = [];
  const start = (l) => {
    l.service.subscribe(render);
    l.service.start();
    services.push(l.service);
    for (const sub of l.subs) {
      start(sub.level);
      zag.connect(l.service.service, normalizeProps).setChild(sub.level.service.service);
      zag.connect(sub.level.service.service, normalizeProps).setParent(l.service.service);
    }
  };
  start(level);
  return () => services.forEach((s) => s.stop());
}

/** The ticked and picked items a menu keeps, and what it says when they change. */
export function menuState({ onSelect, onCheckedChange, onPickedChange } = {}, rerender) {
  const state = {
    ticked: [],
    picked: {},
    tick: (value, on) => {
      state.ticked = on ? [...state.ticked, value] : state.ticked.filter((v) => v !== value);
      onCheckedChange?.(state.ticked);
      rerender();
    },
    pick: (name, value) => {
      state.picked = { ...state.picked, [name]: value };
      onPickedChange?.(state.picked);
      rerender();
    },
    select: (value) => onSelect?.(value),
  };
  return state;
}

/** Starts the menu in `root` (a <div data-midone="menu">). Returns a function that stops it;
 *  its setChecked(values) sets which checkbox items are ticked from code (a "clear filters"),
 *  and its setOpen(open) opens or closes it. */
export function initMenu(root, { onSelect, onCheckedChange, onPickedChange, placement = "bottom-start" } = {}) {
  const trigger = root.querySelector(':scope > [data-midone-part="trigger"]');
  const state = menuState({ onSelect, onCheckedChange, onPickedChange }, () => render());
  const level = menuLevel(root.querySelector(':scope > [data-midone-part="positioner"]'), state, { placement }, root.id);
  root.removeAttribute("data-midone");
  const render = () => {
    spreadProps(trigger, zag.connect(level.service.service, normalizeProps).getTriggerProps());
    renderLevel(level, state);
  };
  render();
  const stop = startLevel(level, render);
  stop.setChecked = (values) => {
    state.ticked = [...values];
    render();
  };
  stop.setOpen = (open) => zag.connect(level.service.service, normalizeProps).setOpen(open);
  return stop;
}
