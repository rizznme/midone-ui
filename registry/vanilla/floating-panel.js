// Floating panel for plain HTML, Laravel Blade and Django. Copy the markup from
// floating-panel.html, then start every panel once:
//
//   import { initFloatingPanel } from "./floating-panel.js";
//   document.querySelectorAll('[data-midone="floating-panel"]').forEach((el) => initFloatingPanel(el));
//
// data-width and data-height on the root set its first size, data-default-open opens it at once.
// To remember where it was left: initFloatingPanel(el, { defaultPosition, onRectChange }).
// From code: const panel = initFloatingPanel(el); panel.open(); panel.close(); panel.stop();
import * as zag from "@zag-js/floating-panel";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes floating-panel (written by npm run sync from spec/floating-panel.js: change them there)
const classes = {
  positioner: "z-60",
  content: "relative flex flex-col overflow-hidden rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100 bg-linear-to-b from-accent to-accent data-maximized:rounded-none data-minimized:box-content",
  drag: "shrink-0",
  header: "flex items-center gap-2.5 py-2.5 ps-4 pe-2",
  heading: "grid min-w-0 flex-1 leading-tight",
  title: "truncate text-sm font-medium",
  description: "truncate text-xs text-muted-foreground",
  control: "flex shrink-0 items-center gap-0.5",
  stage: "flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
  close: "flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
  body: "mx-1.5 mb-1.5 flex min-h-0 flex-1 flex-col overflow-auto rounded-[calc(var(--radius-box)-0.375rem)] border border-border bg-card",
  resize: "z-10 data-[axis=n]:h-2 data-[axis=s]:h-2 data-[axis=e]:w-2 data-[axis=w]:w-2 data-[axis=ne]:z-20 data-[axis=ne]:size-4 data-[axis=nw]:z-20 data-[axis=nw]:size-4 data-[axis=se]:z-20 data-[axis=se]:size-4 data-[axis=sw]:z-20 data-[axis=sw]:size-4",
};
// @end

export { classes };

const GAP = 12;
let count = 0;

/** Where it opens: beside its trigger, above it when there's room, its end edge lined up with the trigger's. */
export function besideTrigger(size) {
  return ({ triggerRect }) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (!triggerRect) return { x: vw - size.width - GAP, y: vh - size.height - GAP };
    const above = triggerRect.top - size.height - GAP;
    const y = above >= GAP ? above : Math.min(triggerRect.bottom + GAP, vh - size.height - GAP);
    const x = Math.min(Math.max(triggerRect.right - size.width, GAP), vw - size.width - GAP);
    return { x, y: Math.max(y, GAP) };
  };
}

/** Starts the floating panel in `root` (a <div data-midone="floating-panel">). */
export function initFloatingPanel(root, { onOpenChange, onRectChange, defaultPosition, defaultSize, portal = true } = {}) {
  const positioner = root.querySelector('[data-midone-part="positioner"]');
  const part = (name) => positioner.querySelector(`[data-midone-part="${name}"]`);
  const size = defaultSize ?? { width: Number(root.dataset.width) || 384, height: Number(root.dataset.height) || 480 };
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-floating-panel-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    defaultOpen: root.hasAttribute("data-default-open"),
    onOpenChange: (details) => onOpenChange?.(details.open),
    defaultSize: size,
    minSize: { width: 280, height: 200 },
    persistRect: true,
    defaultPosition,
    // A given place wins; otherwise it opens beside its trigger.
    getAnchorPosition: defaultPosition ? undefined : besideTrigger(size),
    onPositionChangeEnd: ({ position }) => onRectChange?.({ ...position, ...zag.connect(service.service, normalizeProps).size }),
    onSizeChangeEnd: ({ size: now }) => onRectChange?.({ ...zag.connect(service.service, normalizeProps).position, ...now }),
    translations: { minimize: "Minimize", maximize: "Maximize", restore: "Restore" },
  });
  const trigger = root.querySelector('[data-midone-part="trigger"]');
  const content = part("content");
  // The data-midone marker moves to the panel, as the other stacks have it.
  root.removeAttribute("data-midone");
  content.setAttribute("data-midone", "floating-panel");
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    // While it is moved or resized, nothing on the page gets selected under the pointer.
    document.documentElement.style.userSelect = api.dragging || api.resizing ? "none" : "";
    if (trigger) spreadProps(trigger, api.getTriggerProps());
    spreadProps(positioner, api.getPositionerProps());
    spreadProps(content, api.getContentProps());
    spreadProps(part("drag"), api.getDragTriggerProps());
    spreadProps(part("header"), api.getHeaderProps());
    spreadProps(part("title"), api.getTitleProps());
    spreadProps(part("control"), api.getControlProps());
    positioner.querySelectorAll('[data-midone-part="stage"]').forEach((el) => spreadProps(el, api.getStageTriggerProps({ stage: el.dataset.stage })));
    spreadProps(part("close"), { ...api.getCloseTriggerProps(), "aria-label": "Close" });
    spreadProps(part("body"), api.getBodyProps());
    positioner.querySelectorAll('[data-midone-part="resize"]').forEach((el) => spreadProps(el, api.getResizeTriggerProps({ axis: el.dataset.axis })));
  };
  // A transformed parent would move the fixed panel with it, so it goes to the end of <body>.
  if (portal) document.body.append(positioner);
  render();
  service.subscribe(render);
  service.start();
  return {
    open: () => service.send({ type: "OPEN" }),
    close: () => service.send({ type: "CLOSE" }),
    stop: () => { service.stop(); if (portal) positioner.remove(); },
  };
}
