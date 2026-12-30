// Command (a search palette) for plain HTML, Laravel Blade and Django. Copy the markup from
// command.html, then start it once, saying what picking an item does:
//
//   import { initCommand } from "./command.js";
//   document.querySelectorAll('[data-midone="command"]').forEach((el) =>
//     initCommand(el, { onSelect: (value) => (location.href = value), limit: 3 }));
//
// Items are data-midone-part="item" with a data-value (data-keywords adds words that find
// it, data-disabled turns it off), their name in data-midone-part="label" and, if they have
// them, a data-midone-part="description" and "hint". A group is a data-midone-part="group"
// with its name in data-midone-part="group-label" and, with a limit, a "see-all" button.
// The filters row is optional: a data-midone-part="filter" per group, its data-value the
// group's name. ⌘K / Ctrl K opens it; initCommand(el, { shortcut: false }) turns that off.
import * as zag from "@zag-js/dialog";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";
import { commandStep, commandView } from "./command-core.js";

// @midone-classes command (written by npm run sync from spec/command.js: change them there)
const classes = {
  trigger: "relative flex h-9 cursor-pointer items-center gap-2.5 rounded-full border border-border bg-card px-3.5 text-sm text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
  triggerLabel: "me-auto",
  layer: "contents",
  backdrop: "fixed inset-0 z-70 bg-overlay backdrop-blur-xs transition-[opacity,display] duration-200 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-150",
  positioner: "fixed inset-0 z-70 flex items-start justify-center px-4 pt-[10vh] transition-[display] transition-discrete duration-150",
  content: "w-full max-w-2xl overflow-hidden rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  title: "sr-only",
  search: "flex items-center gap-3 px-5 text-muted-foreground [&>svg]:size-[1.125rem] [&>svg]:shrink-0",
  input: "h-14 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground",
  close: "flex h-6 shrink-0 cursor-pointer items-center rounded-md border border-border px-1.5 text-xs text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring",
  filters: "flex flex-wrap gap-2 border-t border-dashed border-border px-5 py-3.5",
  filter: "flex h-8 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-3.5 text-sm text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring data-selected:border-primary/30 data-selected:bg-primary/8 data-selected:text-primary [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:stroke-[1.5]",
  list: "max-h-[min(60vh,34rem)] scroll-py-2 overflow-y-auto border-t border-dashed border-border",
  group: "border-dashed border-border px-3 py-3 [[role=group]:not([hidden])~&]:border-t",
  groupHead: "flex items-center justify-between gap-3 px-2.5 pb-2",
  groupLabel: "text-xs tracking-wider text-muted-foreground uppercase",
  seeAll: "cursor-pointer text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:underline",
  item: "flex cursor-pointer items-center gap-3 rounded-item px-2.5 py-2 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
  media: "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-control border border-border bg-muted text-muted-foreground [&>img]:size-full [&>img]:object-cover [&>svg]:size-4 [&>svg]:stroke-[1.5]",
  text: "flex min-w-0 flex-1 items-baseline gap-2",
  label: "shrink-0 text-sm text-foreground",
  description: "truncate text-sm text-muted-foreground",
  hint: "ms-auto shrink-0 ps-4 text-xs text-muted-foreground",
  empty: "px-2.5 py-10 text-center text-muted-foreground",
};
// @end

export { classes };

let count = 0;

/** Starts the palette in `root` (a <div data-midone="command">). */
export function initCommand(root, { onSelect, shortcut = "k", portal = true, limit = 0 } = {}) {
  const part = (name, within = root) => within.querySelector(`[data-midone-part="${name}"]`);
  const parts = (name, within = root) => [...within.querySelectorAll(`[data-midone-part="${name}"]`)];
  const layer = part("layer");
  const id = root.id || `midone-command-${++count}`;
  const input = part("input");
  const list = part("list");
  const empty = part("empty");
  const content = part("content");
  root.removeAttribute("data-midone");
  content.setAttribute("data-midone", "command");

  // The groups, each with its name and "See all" (gone without a limit).
  const groups = parts("group").map((el) => {
    el.setAttribute("role", "group");
    const more = part("see-all", el);
    if (more && !limit) more.remove();
    return { el, label: part("group-label", el)?.textContent.trim() ?? "", more: limit ? more : null };
  });
  // What each item says, read once from the markup.
  const items = parts("item").map((el, i) => {
    el.id = `${id}-option-${i}`;
    el.setAttribute("role", "option");
    el.setAttribute("tabindex", "-1");
    const text = (name) => part(name, el)?.textContent.trim() ?? "";
    const label = text("label") || [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join("").trim();
    const disabled = el.hasAttribute("data-disabled");
    if (disabled) el.setAttribute("aria-disabled", "true");
    const group = groups.find((g) => g.el.contains(el))?.label ?? "";
    return { el, item: { value: el.dataset.value, label, group, description: text("description"), hint: text("hint"), keywords: (el.dataset.keywords ?? "").split(/\s+/), disabled } };
  });
  const filters = parts("filter");
  const order = items.map((_, i) => i);
  let query = "";
  let group = null;
  let active = -1;
  let view = commandView([], "", null, limit);
  const usable = (i) => view.shown[i] && !items[i].item.disabled;

  list.id = `${id}-list`;
  list.setAttribute("role", "listbox");
  for (const [k, v] of Object.entries({ role: "combobox", "aria-expanded": "true", "aria-autocomplete": "list", "aria-controls": list.id, autocomplete: "off", spellcheck: "false" })) input.setAttribute(k, v);

  const show = () => {
    items.forEach(({ el }, i) => {
      el.hidden = !view.shown[i];
      el.setAttribute("aria-selected", String(i === active));
      el.toggleAttribute("data-highlighted", i === active);
    });
    groups.forEach((g) => {
      g.el.hidden = !items.some(({ el }, i) => view.shown[i] && g.el.contains(el));
      if (g.more) g.more.hidden = !view.more[g.label];
    });
    filters.forEach((f) => {
      f.setAttribute("aria-pressed", String(group === f.dataset.value));
      f.toggleAttribute("data-selected", group === f.dataset.value);
    });
    empty.hidden = view.shown.some(Boolean);
    if (active >= 0) input.setAttribute("aria-activedescendant", items[active].el.id);
    else input.removeAttribute("aria-activedescendant");
  };
  const highlight = (i) => {
    active = i;
    show();
    items[i]?.el.scrollIntoView({ block: "nearest" });
  };
  // What shows changes (typed, narrowed): the highlight goes back to the first.
  const refresh = () => {
    view = commandView(items.map((x) => x.item), query, group, limit);
    highlight(commandStep(order, usable, -1, 1));
  };
  const narrow = (g) => {
    group = g;
    refresh();
    input.focus();
  };

  const service = new VanillaMachine(zag.machine, {
    id,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    initialFocusEl: () => input,
    onOpenChange: ({ open }) => {
      if (!open) return;
      query = input.value = "";
      group = null;
      refresh();
    },
  });
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(trigger, api.getTriggerProps());
    spreadProps(backdrop, api.getBackdropProps());
    spreadProps(positioner, api.getPositionerProps());
    spreadProps(content, api.getContentProps());
    spreadProps(title, api.getTitleProps());
  };
  const pick = (i) => {
    if (i < 0 || items[i].item.disabled) return;
    onSelect?.(items[i].item.value);
    service.send({ type: "CLOSE" });
  };

  input.addEventListener("input", () => {
    query = input.value;
    refresh();
  });
  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      highlight(commandStep(order, usable, active, event.key === "ArrowDown" ? 1 : -1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      pick(active);
    } else if (event.key === "Backspace" && !query && group !== null) {
      narrow(null);
    }
  });
  items.forEach(({ el, item }, i) => {
    el.addEventListener("pointermove", () => !item.disabled && i !== active && highlight(i));
    el.addEventListener("mousedown", (event) => event.preventDefault());
    el.addEventListener("click", () => pick(i));
  });
  filters.forEach((f) => {
    f.addEventListener("mousedown", (event) => event.preventDefault());
    f.addEventListener("click", () => narrow(group === f.dataset.value ? null : f.dataset.value));
  });
  groups.forEach((g) => {
    g.more?.addEventListener("mousedown", (event) => event.preventDefault());
    g.more?.addEventListener("click", () => narrow(g.label));
  });
  part("close")?.addEventListener("click", () => service.send({ type: "CLOSE" }));
  const onShortcut = (event) => {
    if (!shortcut || event.key.toLowerCase() !== shortcut || !(event.metaKey || event.ctrlKey)) return;
    event.preventDefault();
    service.send({ type: "OPEN" });
  };
  window.addEventListener("keydown", onShortcut);

  // The palette goes to the end of <body>, so no parent can hold its fixed backdrop.
  const trigger = part("trigger");
  const backdrop = part("backdrop");
  const positioner = part("positioner");
  const title = part("title");
  if (portal) document.body.append(layer);
  view = commandView(items.map((x) => x.item), "", null, limit);
  show();
  render();
  service.subscribe(render);
  service.start();
  return {
    open: () => service.send({ type: "OPEN" }),
    close: () => service.send({ type: "CLOSE" }),
    stop: () => {
      window.removeEventListener("keydown", onShortcut);
      service.stop();
      if (portal) layer.remove();
    },
  };
}
