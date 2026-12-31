// Sheet for plain HTML, Laravel Blade and Django. Copy the markup from sheet.html,
// then start every dialog once:
//
//   import { initSheet } from "./sheet.js";
//   document.querySelectorAll('[data-midone="sheet"]').forEach((el) => initSheet(el));
//
// Anything inside it with data-midone-close closes it. data-default-open on the root opens it at once.
// From code: const sheet = initSheet(el); sheet.open(); sheet.close(); sheet.stop();
import * as zag from "@zag-js/dialog";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";
import { initScrollArea } from "./scroll-area.js";

// @midone-classes sheet (written by npm run sync from spec/sheet.js: change them there)
const classes = {
  layer: "contents",
  backdrop: "fixed inset-0 z-70 bg-overlay backdrop-blur-xs transition-[opacity,display] duration-200 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-150",
  positioner: {
    right: "fixed inset-0 z-70 flex justify-end p-3 transition-[display] transition-discrete duration-300",
    left: "fixed inset-0 z-70 flex justify-start p-3 transition-[display] transition-discrete duration-300",
    top: "fixed inset-0 z-70 flex flex-col justify-start p-3 transition-[display] transition-discrete duration-300",
    bottom: "fixed inset-0 z-70 flex flex-col justify-end p-3 transition-[display] transition-discrete duration-300",
  },
  content: "relative flex flex-col rounded-box border border-border bg-popover text-foreground px-6 pt-6 pb-7 shadow-popup outline-none transition-[opacity,translate,display] duration-300 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-200",
  side: {
    right: "h-full w-3/4 max-w-sm starting:translate-x-[calc(100%+0.75rem)] data-[state=closed]:translate-x-[calc(100%+0.75rem)]",
    left: "h-full w-3/4 max-w-sm starting:-translate-x-[calc(100%+0.75rem)] data-[state=closed]:-translate-x-[calc(100%+0.75rem)]",
    top: "w-full starting:-translate-y-[calc(100%+0.75rem)] data-[state=closed]:-translate-y-[calc(100%+0.75rem)]",
    bottom: "w-full starting:translate-y-[calc(100%+0.75rem)] data-[state=closed]:translate-y-[calc(100%+0.75rem)]",
  },
  title: "pe-10 text-lg font-medium",
  description: "mt-1.5 text-muted-foreground",
  body: "-mx-[var(--sheet-gutter,1.5rem)] mt-5 min-h-0 flex-1",
  bodyInner: "px-[var(--sheet-gutter,1.5rem)] py-1",
  footer: "mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4",
  close: "absolute top-5 end-5 flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
};
// @end

export { classes };

let count = 0;

/** Starts the sheet in `root` (a <div data-midone="sheet">). */
export function initSheet(root, { onOpenChange, portal = true } = {}) {
  // Parts are found in the root, or in the layer once it has gone to <body>.
  const layer = root.querySelector('[data-midone-part="layer"]');
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`) ?? layer?.querySelector(`[data-midone-part="${name}"]`);
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-sheet-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    defaultOpen: root.hasAttribute("data-default-open"),
    onOpenChange: (details) => onOpenChange?.(details.open),
  });
  // The data-midone marker moves to the card, as the other stacks have it.
  const content = part("content");
  root.removeAttribute("data-midone");
  content.setAttribute("data-midone", "sheet");
  let wasOpen = false;
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    // Overlays share one z-index, so the one opened last must come last: a dialog opened
    // from a sheet goes over it, whichever was set up first.
    if (api.open && !wasOpen && portal && layer) document.body.append(layer);
    wasOpen = api.open;
    if (part("trigger")) spreadProps(part("trigger"), api.getTriggerProps());
    spreadProps(part("backdrop"), api.getBackdropProps());
    spreadProps(part("positioner"), api.getPositionerProps());
    spreadProps(content, api.getContentProps());
    spreadProps(part("title"), api.getTitleProps());
    if (part("description")) spreadProps(part("description"), api.getDescriptionProps());
    spreadProps(part("close"), { ...api.getCloseTriggerProps(), "aria-label": "Close" });
  };
  // The body scrolls in its own Scroll Area.
  const stopScroll = part("body") ? initScrollArea(part("body")) : () => {};
  const onClose = (event) => event.target.closest("[data-midone-close]") && service.send({ type: "CLOSE" });
  content.addEventListener("click", onClose);
  // A blurred or transformed parent would hold the fixed backdrop inside itself, so the
  // layer goes to the end of <body>.
  if (portal && layer) document.body.append(layer);
  render();
  service.subscribe(render);
  service.start();
  return {
    open: () => service.send({ type: "OPEN" }),
    close: () => service.send({ type: "CLOSE" }),
    stop: () => { content.removeEventListener("click", onClose); stopScroll(); service.stop(); if (portal && layer) layer.remove(); },
  };
}
