// Scroll Area for plain HTML, Laravel Blade and Django. Copy the markup from
// scroll-area.html, give it a height, then start it:
//
//   import { initScrollArea } from "./scroll-area.js";
//   document.querySelectorAll('[data-midone="scroll-area"]').forEach((el) => initScrollArea(el));
import * as zag from "@zag-js/scroll-area";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes scroll-area (written by npm run sync from spec/scroll-area.js: change them there)
const classes = {
  root: "relative overflow-hidden",
  viewport: "peer size-full outline-none [scrollbar-width:none] focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset [&::-webkit-scrollbar]:hidden",
  content: "",
  scrollbar: "pointer-events-none relative z-20 m-1 flex rounded-full bg-accent opacity-0 transition-opacity duration-150 data-hover:pointer-events-auto data-hover:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0 data-[orientation=horizontal]:h-1.5 data-[orientation=vertical]:w-1.5 data-[orientation=horizontal]:[&:not([data-overflow-x])]:hidden data-[orientation=vertical]:[&:not([data-overflow-y])]:hidden",
  thumb: "rounded-[inherit] bg-muted-foreground/40 data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
  corner: "bg-transparent",
  fadeTop: "pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-linear-to-b from-[var(--scroll-fade,var(--color-popover))] to-transparent opacity-0 transition-opacity duration-150 peer-[[data-overflow-y]:not([data-at-top])]:opacity-100",
  fadeBottom: "pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-linear-to-t from-[var(--scroll-fade,var(--color-popover))] to-transparent opacity-0 transition-opacity duration-150 peer-[[data-overflow-y]:not([data-at-bottom])]:opacity-100",
};
// @end

export { classes };

let count = 0;
const started = new WeakMap();
const FOCUSABLE = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1']), [contenteditable='true']";

/** Starts the scroll area in `root` (a <div data-midone="scroll-area">). Returns a function that stops it. */
export function initScrollArea(root) {
  // Once only: a sheet's or a dialog's body is a scroll area its own init starts, which a page
  // starting every [data-midone="scroll-area"] would reach too.
  if (started.has(root)) return started.get(root);
  const part = (name) => root.querySelector(`:scope > [data-midone-part="${name}"]`);
  const bars = [...root.querySelectorAll(':scope > [data-midone-part="scrollbar"]')].map((el) => ({ el, orientation: el.dataset.orientation, thumb: el.querySelector('[data-midone-part="thumb"]') }));
  const service = new VanillaMachine(zag.machine, { id: root.id || `midone-scroll-area-${++count}`, dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr" });
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    spreadProps(part("viewport"), api.getViewportProps());
    spreadProps(part("viewport").querySelector('[data-midone-part="content"]'), api.getContentProps());
    for (const { el, orientation, thumb } of bars) {
      spreadProps(el, api.getScrollbarProps({ orientation }));
      spreadProps(thumb, api.getThumbProps({ orientation }));
    }
    if (part("corner")) spreadProps(part("corner"), api.getCornerProps());
  };
  render();
  service.subscribe(render);
  service.start();
  // Keyboard scrolling: with nothing focusable inside (a long text), the viewport itself takes focus,
  // so arrows and Page Down reach it. With a link or a field inside it stays out of the tab order:
  // focus inside scrolls it already, and a dialog's first focus lands on its first field.
  const viewport = part("viewport");
  const check = () => {
    const keyboard = !viewport.querySelector(FOCUSABLE);
    if (keyboard && viewport.getAttribute("tabindex") !== "0") viewport.setAttribute("tabindex", "0");
    if (!keyboard && viewport.hasAttribute("tabindex")) viewport.removeAttribute("tabindex");
  };
  check();
  const watch = new MutationObserver(check);
  watch.observe(viewport, { childList: true, subtree: true, attributes: true, attributeFilter: ["disabled", "tabindex", "href", "contenteditable"] });
  const stop = () => { watch.disconnect(); service.stop(); started.delete(root); };
  started.set(root, stop);
  return stop;
}
