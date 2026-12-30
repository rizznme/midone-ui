// Combobox for plain HTML, Laravel Blade and Django. Copy the markup from combobox.html
// (one item per option, with data-value), then start it:
//
//   import { initCombobox } from "./combobox.js";
//   document.querySelectorAll('[data-midone="combobox"]').forEach((el) => initCombobox(el));
//
// On the root: data-placeholder, data-default-value. The hidden data-midone-part="value"
// input carries the value in a form.
import * as zag from "@zag-js/combobox";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes combobox (written by npm run sync from spec/combobox.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-2",
  label: "font-medium",
  control: "relative",
  input: "flex w-full min-w-0 rounded-control border border-input bg-card px-3 shadow-control transition-[box-shadow,border-color] duration-150 ease-out outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring aria-invalid:border-danger aria-invalid:ring-danger/20 disabled:cursor-not-allowed disabled:opacity-50 file:me-3 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground pe-10",
  size: {
    sm: "h-8 text-xs",
    md: "h-9 text-sm",
    lg: "h-10 text-base",
    xl: "h-12 text-lg",
  },
  trigger: "absolute inset-y-0 end-1.5 my-auto size-7 flex cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4 [&>svg]:transition-[rotate] [&>svg]:duration-200 [&>svg]:ease-out data-[state=open]:[&>svg]:rotate-180",
  positioner: "z-50",
  content: "max-h-72 min-w-(--reference-width) overflow-y-auto p-1.5 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  item: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
  itemText: "flex-1",
  itemIndicator: "flex text-primary [&>svg]:size-3.5",
  empty: "px-2.5 py-1.5 text-muted-foreground",
};
// @end

export { classes };

let count = 0;

/** Starts the combobox in `root` (a <div data-midone="combobox">). Returns a function that stops it. */
export function initCombobox(root, { onValueChange } = {}) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const content = part("content");
  const empty = part("empty");
  const all = [...root.querySelectorAll('[data-midone-part="item"]')].map((el) => {
    const item = { value: el.dataset.value, label: el.querySelector('[data-midone-part="item-text"]').textContent.trim() };
    if (el.hasAttribute("data-disabled")) item.disabled = true;
    return { el, item };
  });
  let shown = all;
  const show = (text) => {
    const q = text.trim().toLowerCase();
    shown = all.filter(({ item }) => item.label.toLowerCase().includes(q));
    // Only the matches stay in the list, in order, with the empty note when there are none.
    content.replaceChildren(...(shown.length ? [] : empty ? [empty] : []), ...shown.map((s) => s.el));
    service.updateProps({ ...props(), collection: zag.collection({ items: shown.map((s) => s.item) }) });
    render();
  };
  const hidden = part("value");
  const defaultValue = root.dataset.defaultValue;
  const props = () => ({
    id: root.id || id,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    // Fixed, so a list opened inside a scrolling dialog or sheet isn't cut off by it.
    positioning: { strategy: "fixed" },
    placeholder: root.dataset.placeholder,
    defaultValue: defaultValue ? [defaultValue] : undefined,
    defaultInputValue: all.find((s) => s.item.value === defaultValue)?.item.label,
    openOnClick: true,
    onOpenChange: () => show(""),
    onInputValueChange: (d) => show(d.reason === "input-change" ? d.inputValue : ""),
    onValueChange: (d) => {
      if (hidden) hidden.value = d.value[0] ?? "";
      onValueChange?.(d.value[0] ?? null);
    },
  });
  const id = `midone-combobox-${++count}`;
  const service = new VanillaMachine(zag.machine, { ...props(), collection: zag.collection({ items: all.map((s) => s.item) }) });
  if (hidden && defaultValue) hidden.value = defaultValue;
  content.replaceChildren(...all.map((s) => s.el));
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    if (part("label")) spreadProps(part("label"), api.getLabelProps());
    spreadProps(part("control"), api.getControlProps());
    spreadProps(part("input"), api.getInputProps());
    spreadProps(part("trigger"), api.getTriggerProps());
    spreadProps(part("positioner"), api.getPositionerProps());
    spreadProps(content, api.getContentProps());
    for (const { el, item } of shown) {
      spreadProps(el, api.getItemProps({ item }));
      spreadProps(el.querySelector('[data-midone-part="item-text"]'), api.getItemTextProps({ item }));
      spreadProps(el.querySelector('[data-midone-part="item-indicator"]'), api.getItemIndicatorProps({ item }));
    }
  };
  render();
  service.subscribe(render);
  service.start();
  return () => service.stop();
}
