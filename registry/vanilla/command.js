// Command (a search palette) for plain HTML, Laravel Blade and Django. Copy the markup from
// command.html, then start it once, saying what picking an item does:
//
//   import { initCommand } from "./command.js";
//   document.querySelectorAll('[data-midone="command"]').forEach((el) =>
//     initCommand(el, { onSelect: (value) => (location.href = value) }));
//
// Items are data-midone-part="item" with a data-value (data-keywords adds words that find
// it, data-disabled turns it off); a group is a data-midone-part="group" whose first child
// is its label. ⌘K / Ctrl K opens it; initCommand(el, { shortcut: false }) turns that off.
import * as zag from "@zag-js/dialog";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";
import { commandMatches, commandStep } from "./command-core.js";

// @midone-classes command (written by npm run sync from spec/command.js: change them there)
const classes = {
  trigger: "flex h-9 cursor-pointer items-center gap-2.5 rounded-full border border-border bg-card px-3.5 text-sm text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
  layer: "contents",
  backdrop: "fixed inset-0 z-70 bg-overlay backdrop-blur-xs data-[state=open]:animate-in data-[state=open]:fade-in-0",
  positioner: "fixed inset-0 z-70 flex items-start justify-center px-4 pt-[12vh]",
  content: "w-full max-w-lg overflow-hidden rounded-box border border-border bg-popover shadow-popup outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
  title: "sr-only",
  search: "flex items-center gap-2.5 border-b border-border px-4 text-muted-foreground [&>svg]:size-4 [&>svg]:shrink-0",
  input: "h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground",
  list: "max-h-80 scroll-py-1.5 overflow-y-auto p-1.5",
  groupLabel: "px-2.5 pt-2 pb-1 text-xs font-medium text-muted-foreground",
  item: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
  hint: "ms-auto truncate ps-4 text-xs text-muted-foreground",
  empty: "px-2.5 py-8 text-center text-muted-foreground",
};
// @end

export { classes };

let count = 0;

/** Starts the palette in `root` (a <div data-midone="command">). */
export function initCommand(root, { onSelect, shortcut = "k", portal = true } = {}) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const layer = part("layer");
  const id = root.id || `midone-command-${++count}`;
  const input = part("input");
  const list = part("list");
  const empty = part("empty");
  const content = part("content");
  root.removeAttribute("data-midone");
  content.setAttribute("data-midone", "command");


  // What each item says, read once from the markup.
  const items = [...root.querySelectorAll('[data-midone-part="item"]')].map((el, i) => {
    el.id = `${id}-option-${i}`;
    el.setAttribute("role", "option");
    el.setAttribute("tabindex", "-1");
    const hint = el.querySelector("span")?.textContent ?? "";
    const label = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join("").trim();
    const disabled = el.hasAttribute("data-disabled");
    if (disabled) el.setAttribute("aria-disabled", "true");
    return { el, item: { value: el.dataset.value, label, hint, keywords: (el.dataset.keywords ?? "").split(/\s+/), disabled } };
  });
  const groups = [...root.querySelectorAll('[data-midone-part="group"]')];
  groups.forEach((g) => g.setAttribute("role", "group"));
  const order = items.map((_, i) => i);
  let query = "";
  let active = -1;
  const usableFor = (q) => (i) => commandMatches(items[i].item, q) && !items[i].item.disabled;

  list.id = `${id}-list`;
  list.setAttribute("role", "listbox");
  for (const [k, v] of Object.entries({ role: "combobox", "aria-expanded": "true", "aria-autocomplete": "list", "aria-controls": list.id, autocomplete: "off", spellcheck: "false" })) input.setAttribute(k, v);

  const show = () => {
    items.forEach(({ el, item }, i) => {
      el.hidden = !commandMatches(item, query);
      el.setAttribute("aria-selected", String(i === active));
      el.toggleAttribute("data-highlighted", i === active);
    });
    groups.forEach((g) => (g.hidden = ![...g.querySelectorAll('[data-midone-part="item"]')].some((el) => !el.hidden)));
    empty.hidden = items.some(({ el }) => !el.hidden);
    if (active >= 0) input.setAttribute("aria-activedescendant", items[active].el.id);
    else input.removeAttribute("aria-activedescendant");
  };
  const highlight = (i) => {
    active = i;
    show();
    items[i]?.el.scrollIntoView({ block: "nearest" });
  };

  const service = new VanillaMachine(zag.machine, {
    id,
    initialFocusEl: () => input,
    onOpenChange: ({ open }) => {
      if (!open) return;
      query = input.value = "";
      highlight(commandStep(order, usableFor(""), -1, 1));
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
    highlight(commandStep(order, usableFor(query), -1, 1));
  });
  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      highlight(commandStep(order, usableFor(query), active, event.key === "ArrowDown" ? 1 : -1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      pick(active);
    }
  });
  items.forEach(({ el, item }, i) => {
    el.addEventListener("pointermove", () => !item.disabled && i !== active && highlight(i));
    el.addEventListener("mousedown", (event) => event.preventDefault());
    el.addEventListener("click", () => pick(i));
  });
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
