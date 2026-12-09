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
  viewport: "size-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
  content: "",
  scrollbar: "pointer-events-none relative m-1 flex rounded-full bg-accent opacity-0 transition-opacity duration-150 data-hover:pointer-events-auto data-hover:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0 data-[orientation=horizontal]:h-1.5 data-[orientation=vertical]:w-1.5 data-[orientation=horizontal]:[&:not([data-overflow-x])]:hidden data-[orientation=vertical]:[&:not([data-overflow-y])]:hidden",
  thumb: "rounded-[inherit] bg-muted-foreground/40 data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
  corner: "bg-transparent",
};
// @end

export { classes };

let count = 0;

/** Starts the scroll area in `root` (a <div data-midone="scroll-area">). Returns a function that stops it. */
export function initScrollArea(root) {
  const part = (name) => root.querySelector(`:scope > [data-midone-part="${name}"]`);
  const bars = [...root.querySelectorAll(':scope > [data-midone-part="scrollbar"]')].map((el) => ({ el, orientation: el.dataset.orientation, thumb: el.querySelector('[data-midone-part="thumb"]') }));
  const service = new VanillaMachine(zag.machine, { id: root.id || `midone-scroll-area-${++count}` });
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
  return () => service.stop();
}
