// Tags Input for plain HTML, Laravel Blade and Django. Copy the markup from tags-input.html (its
// <template> is how one tag is drawn), then start each one on the page:
//
//   import { initTagsInput } from "./tags-input.js";
//   document.querySelectorAll('[data-midone="tags-input"]').forEach((el) => initTagsInput(el, { onValueChange: (tags) => save(tags) }));
//
// data-value holds the first tags as JSON, data-max the most it takes. The form gets them, comma
// separated, from the hidden input's name.
import * as zag from "@zag-js/tags-input";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes tags-input (written by npm run sync from spec/tags-input.js: change them there)
const classes = {
  root: "grid gap-1.5",
  label: "text-sm font-medium",
  control: "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-control border border-input bg-card px-2 py-1.5 shadow-control transition-[box-shadow,border-color] duration-150 ease-out focus-within:ring-3 focus-within:ring-ring data-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:opacity-50",
  item: "contents",
  tag: "inline-flex h-6 max-w-full items-center gap-1 rounded-item bg-muted ps-2 pe-0.5 text-xs font-medium outline-none data-highlighted:ring-2 data-highlighted:ring-ring",
  text: "truncate",
  remove: "grid size-5 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground [&_svg]:size-3",
  edit: "h-6 w-20 rounded-item bg-transparent px-2 text-xs outline-none ring-2 ring-ring",
  input: "h-6 min-w-24 flex-1 bg-transparent px-1 text-sm outline-none placeholder:text-muted-foreground",
};
// @end
export { classes };

let count = 0;

/** Starts the tags input in `root`. Returns a function that stops it. */
export function initTagsInput(root, { onValueChange } = {}) {
  const part = (name, from = root) => from.querySelector(`[data-midone-part="${name}"]`);
  const template = part("item-template");
  const input = part("input");
  const hidden = part("hidden-input");
  const placeholder = input.getAttribute("placeholder");
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-tags-input-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    defaultValue: JSON.parse(root.dataset.value || "[]"),
    max: root.dataset.max ? Number(root.dataset.max) : undefined,
    disabled: root.hasAttribute("data-disabled"),
    name: hidden?.getAttribute("name") ?? undefined,
    addOnPaste: true,
    blurBehavior: "add",
    onValueChange: (d) => onValueChange?.(d.value),
  });
  let drawn = null;
  let tags = [];
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    // The tags' nodes, drawn again only when the tags change (not on every keystroke).
    const key = JSON.stringify(api.value);
    if (key !== drawn) {
      tags.forEach((n) => n.remove());
      tags = api.value.map((value) => {
        const node = template.content.firstElementChild.cloneNode(true);
        part("item-text", node).textContent = value;
        input.before(node);
        return node;
      });
      drawn = key;
    }
    spreadProps(root, api.getRootProps());
    if (part("label")) spreadProps(part("label"), api.getLabelProps());
    spreadProps(part("control"), api.getControlProps());
    tags.forEach((node, index) => {
      const item = { index, value: api.value[index] };
      spreadProps(node, api.getItemProps(item));
      spreadProps(part("item-preview", node), api.getItemPreviewProps(item));
      spreadProps(part("item-text", node), api.getItemTextProps(item));
      spreadProps(part("item-delete-trigger", node), api.getItemDeleteTriggerProps(item));
      spreadProps(part("item-input", node), api.getItemInputProps(item));
    });
    spreadProps(input, api.getInputProps());
    if (api.atMax) input.removeAttribute("placeholder");
    else if (placeholder) input.setAttribute("placeholder", placeholder);
    if (hidden) spreadProps(hidden, api.getHiddenInputProps());
  };
  render();
  service.subscribe(render);
  service.start();
  return () => service.stop();
}
