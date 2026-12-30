// Hover Card for plain HTML, Laravel Blade and Django. Copy the markup from hover-card.html (the
// link, then the card), then start each one on the page:
//
//   import { initHoverCard } from "./hover-card.js";
//   document.querySelectorAll('[data-midone="hover-card"]').forEach((el) => initHoverCard(el));
//
// data-placement ("bottom", "top", "left", "right") and data-open-delay (ms) on the root.
import * as zag from "@zag-js/hover-card";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes hover-card (written by npm run sync from spec/hover-card.js: change them there)
const classes = {
  positioner: "z-50",
  content: "w-72 p-4 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  arrow: "[--arrow-size:10px] [--arrow-background:var(--color-popover)]",
  tip: "border-s border-t border-border",
};
// @end
export { classes };

let count = 0;

/** Starts the hover card in `root`. Returns a function that stops it. */
export function initHoverCard(root) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const content = part("content");
  root.removeAttribute("data-midone");
  content.setAttribute("data-midone", "hover-card");
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-hover-card-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    openDelay: Number(root.dataset.openDelay ?? 500),
    closeDelay: 200,
    positioning: { placement: root.dataset.placement || "bottom", strategy: "fixed" },
  });
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(part("trigger"), api.getTriggerProps());
    spreadProps(part("positioner"), api.getPositionerProps());
    spreadProps(content, api.getContentProps());
    if (part("arrow")) spreadProps(part("arrow"), api.getArrowProps());
    if (part("arrow-tip")) spreadProps(part("arrow-tip"), api.getArrowTipProps());
  };
  render();
  service.subscribe(render);
  service.start();
  return () => service.stop();
}
