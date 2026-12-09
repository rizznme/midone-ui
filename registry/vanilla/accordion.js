// Accordion for plain HTML, Laravel Blade and Django. Copy the markup from accordion.html,
// then start them once:
//
//   import { initAccordion } from "./accordion.js";
//   document.querySelectorAll('[data-midone="accordion"]').forEach((el) => initAccordion(el));
//
// On the root: data-multiple (several open at once), data-default-value="a b" (open at first).
// Each item has its data-value; data-disabled turns one off.
import * as zag from "@zag-js/accordion";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes accordion (written by npm run sync from spec/accordion.js: change them there)
const classes = {
  root: {
    default: "flex flex-col",
    boxed: "flex flex-col gap-3",
  },
  item: {
    default: "border-b border-foreground/10 last:border-b-transparent",
    boxed: "rounded-xl border border-foreground/10 bg-background bg-linear-to-b from-transparent to-foreground/3 px-4 shadow-md/5 dark:to-foreground/5",
  },
  trigger: "flex w-full cursor-pointer items-center gap-2 rounded-md py-4 text-start font-medium outline-none hover:underline focus-visible:ring-3 focus-visible:ring-foreground/15 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  indicator: "ms-auto flex opacity-70 transition [&>svg]:size-4 data-[state=open]:rotate-180",
  content: "pb-4 opacity-80 data-[state=open]:animate-in data-[state=open]:fade-in-0",
};
// @end

export { classes };

let count = 0;

/** Starts the accordion in `root` (a <div data-midone="accordion">). Returns a function that stops it. */
export function initAccordion(root, { onValueChange } = {}) {
  const items = [...root.querySelectorAll(':scope > [data-midone-part="item"]')].map((el) => ({
    el,
    props: el.hasAttribute("data-disabled") ? { value: el.dataset.value, disabled: true } : { value: el.dataset.value },
  }));
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-accordion-${++count}`,
    multiple: root.hasAttribute("data-multiple"),
    collapsible: true,
    defaultValue: root.dataset.defaultValue ? root.dataset.defaultValue.split(" ") : undefined,
    onValueChange: (d) => onValueChange?.(d.value),
  });
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    for (const { el, props } of items) {
      const part = (name) => el.querySelector(`[data-midone-part="${name}"]`);
      spreadProps(el, api.getItemProps(props));
      spreadProps(part("trigger"), api.getItemTriggerProps(props));
      spreadProps(part("indicator"), api.getItemIndicatorProps(props));
      spreadProps(part("content"), api.getItemContentProps(props));
    }
  };
  render();
  service.subscribe(render);
  service.start();
  return () => service.stop();
}
