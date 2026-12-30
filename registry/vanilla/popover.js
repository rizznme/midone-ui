// Popover and Tooltip for plain HTML, Laravel Blade and Django. Copy the markup from
// popover.html, then start them once:
//
//   import { initPopover, initTooltip } from "./popover.js";
//   document.querySelectorAll('[data-midone="popover"]').forEach((el) => initPopover(el));
//   document.querySelectorAll('[data-midone="tooltip"]').forEach((el) => initTooltip(el));
//
// data-placement on the root ("top", "bottom-start", ...). Inside a popover, anything with
// data-midone-close closes it.
import * as popover from "@zag-js/popover";
import * as tooltip from "@zag-js/tooltip";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes popover (written by npm run sync from spec/popover.js: change them there)
const classes = {
  popover: {
    positioner: "z-50",
    content: "w-72 p-4 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
    arrow: "[--arrow-size:10px] [--arrow-background:var(--color-popover)]",
    tip: "border-s border-t border-border",
    title: "text-base font-medium",
    description: "mt-1 text-muted-foreground",
    body: "mt-3",
  },
  tooltip: {
    positioner: "z-50",
    content: "max-w-xs rounded-control border border-border bg-popover text-foreground px-3 py-1.5 text-xs shadow-popup origin-(--transform-origin) transition-[opacity,scale,display] duration-100 ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:opacity-0",
    arrow: "[--arrow-size:10px] [--arrow-background:var(--color-popover)]",
    tip: "border-s border-t border-border",
  },
};
// @end

export { classes };

let count = 0;

function start(root, machine, connect, props, marker) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const service = new VanillaMachine(machine, { dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr", ...props });
  const content = part("content");
  root.removeAttribute("data-midone");
  content.setAttribute("data-midone", marker);
  const render = () => {
    const api = connect(service.service, normalizeProps);
    spreadProps(part("trigger"), api.getTriggerProps());
    spreadProps(part("positioner"), api.getPositionerProps());
    spreadProps(content, api.getContentProps());
    // The arrow is optional: a popover without one (a menu-like panel) leaves it out.
    if (part("arrow")) spreadProps(part("arrow"), api.getArrowProps());
    if (part("arrow-tip")) spreadProps(part("arrow-tip"), api.getArrowTipProps());
    if (part("title")) spreadProps(part("title"), api.getTitleProps());
    if (part("description")) spreadProps(part("description"), api.getDescriptionProps());
  };
  render();
  service.subscribe(render);
  service.start();
  return { service, content };
}

/** Starts the popover in `root` (a <div data-midone="popover">). */
export function initPopover(root, { onOpenChange } = {}) {
  const { service, content } = start(root, popover.machine, popover.connect, {
    id: root.id || `midone-popover-${++count}`,
    positioning: { placement: root.dataset.placement || "bottom", strategy: "fixed" },
    onOpenChange: (d) => onOpenChange?.(d.open),
  }, "popover");
  const onClose = (event) => event.target.closest("[data-midone-close]") && service.send({ type: "CLOSE" });
  content.addEventListener("click", onClose);
  return { open: () => service.send({ type: "OPEN" }), close: () => service.send({ type: "CLOSE" }), stop: () => { content.removeEventListener("click", onClose); service.stop(); } };
}

/** Starts the tooltip in `root` (a <div data-midone="tooltip">). Returns a function that stops it. */
export function initTooltip(root) {
  const { service } = start(root, tooltip.machine, tooltip.connect, {
    id: root.id || `midone-tooltip-${++count}`,
    openDelay: Number(root.dataset.openDelay ?? 300),
    closeDelay: 100,
    positioning: { placement: root.dataset.placement || "top", strategy: "fixed" },
  }, "tooltip");
  return () => service.stop();
}
