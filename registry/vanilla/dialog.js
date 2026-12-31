// Dialog for plain HTML, Laravel Blade and Django. Copy the markup from dialog.html,
// then start every dialog once:
//
//   import { initDialog } from "./dialog.js";
//   document.querySelectorAll('[data-midone="dialog"]').forEach((el) => initDialog(el));
//
// Anything inside it with data-midone-close closes it. data-default-open on the root opens it at once.
// From code: const dialog = initDialog(el); dialog.open(); dialog.close(); dialog.stop();
import * as zag from "@zag-js/dialog";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";
import { initScrollArea } from "./scroll-area.js";

// @midone-classes dialog (written by npm run sync from spec/dialog.js: change them there)
const classes = {
  layer: "contents",
  backdrop: "fixed inset-0 z-70 bg-overlay backdrop-blur-xs transition-[opacity,display] duration-200 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-150",
  positioner: "fixed inset-0 z-70 flex items-center justify-center p-4 transition-[display] transition-discrete duration-200",
  content: "relative w-full max-w-lg px-6 pt-6 pb-7 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-200 starting:translate-y-2 data-[state=closed]:translate-y-1 data-[state=closed]:duration-150",
  title: "pe-10 text-base font-medium",
  description: "mt-1.5 text-muted-foreground",
  body: "-mx-6 mt-5 [&>[data-part=viewport]]:max-h-[calc(100dvh-12rem)]",
  bodyInner: "px-6 py-1",
  close: "absolute top-5 end-5 flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
};
// @end

export { classes };

let count = 0;

/** Starts the dialog in `root` (a <div data-midone="dialog">). */
export function initDialog(root, { onOpenChange, portal = true } = {}) {
  // Parts are found in the root, or in the layer once it has gone to <body>.
  const layer = root.querySelector('[data-midone-part="layer"]');
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`) ?? layer?.querySelector(`[data-midone-part="${name}"]`);
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-dialog-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    defaultOpen: root.hasAttribute("data-default-open"),
    onOpenChange: (details) => onOpenChange?.(details.open),
  });
  // The data-midone marker moves to the card, as the other stacks have it.
  const content = part("content");
  root.removeAttribute("data-midone");
  content.setAttribute("data-midone", "dialog");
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
