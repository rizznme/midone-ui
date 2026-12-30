// Splitter for plain HTML, Laravel Blade and Django. Copy the markup from splitter.html, then start it:
//
//   import { initSplitter } from "./splitter.js";
//   initSplitter(el, { onResize: (sizes) => console.log(sizes) });
//
// Each panel is a data-midone-part="panel" with its data-id, and optionally data-size,
// data-min-size and data-max-size (a number is a percent, or 240px / 16rem); a
// data-midone-part="resize-trigger" sits between each two. data-orientation="vertical" on the
// root stacks them.
import * as zag from "@zag-js/splitter";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes splitter (written by npm run sync from spec/splitter.js: change them there)
const classes = {
  root: "flex size-full min-h-0 min-w-0 data-[orientation=vertical]:flex-col",
  panel: "relative min-h-0 min-w-0 overflow-hidden",
  handle: "group/handle relative z-10 flex shrink-0 items-center justify-center bg-border outline-none data-[orientation=horizontal]:w-px data-[orientation=horizontal]:cursor-col-resize data-[orientation=vertical]:h-px data-[orientation=vertical]:cursor-row-resize after:absolute data-[orientation=horizontal]:after:inset-y-0 data-[orientation=horizontal]:after:-inset-x-1.5 data-[orientation=vertical]:after:inset-x-0 data-[orientation=vertical]:after:-inset-y-1.5 data-dragging:bg-primary focus-visible:bg-primary",
  grip: "flex h-5 w-3 items-center justify-center rounded-item border border-border bg-card text-muted-foreground shadow-control group-data-[orientation=vertical]/handle:rotate-90 [&>svg]:size-2.5",
};
// @end

export { classes };

let count = 0;
const size = (v) => (v === undefined ? undefined : /^-?\d*\.?\d+$/.test(v) ? Number(v) : v);

/** Starts the splitter in `root` (a <div data-midone="splitter">). Returns a function that stops it. */
export function initSplitter(root, { onResize } = {}) {
  const panels = [...root.querySelectorAll(':scope > [data-midone-part="panel"]')].map((el) => ({ el, id: el.dataset.id, size: size(el.dataset.size), minSize: size(el.dataset.minSize), maxSize: size(el.dataset.maxSize) }));
  const handles = [...root.querySelectorAll(':scope > [data-midone-part="resize-trigger"]')];
  // Each panel's starting size: given, or an even share of what the given ones leave.
  const given = panels.reduce((left, p) => (typeof p.size === "number" ? left - p.size : left), 100);
  const rest = panels.filter((p) => p.size === undefined).length;
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-splitter-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    orientation: root.dataset.orientation === "vertical" ? "vertical" : "horizontal",
    panels: panels.map(({ id, minSize, maxSize }) => ({ id, minSize, maxSize })),
    defaultSize: panels.map((p) => p.size ?? Math.max(given, 0) / Math.max(rest, 1)),
    onResize: (details) => onResize?.(details.size),
  });
  // The markup's own settings go: from here on Zag writes the layout.
  for (const p of panels) for (const a of ["data-size", "data-min-size", "data-max-size"]) p.el.removeAttribute(a);
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    panels.forEach((p, i) => {
      spreadProps(p.el, api.getPanelProps({ id: p.id }));
      if (i > 0) spreadProps(handles[i - 1], api.getResizeTriggerProps({ id: `${panels[i - 1].id}:${p.id}` }));
    });
  };
  render();
  service.subscribe(render);
  service.start();
  return () => service.stop();
}
