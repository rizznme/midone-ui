// Breadcrumb for plain HTML, Laravel Blade and Django: copy the markup from breadcrumb.html.
// A trail with no "..." needs no script. One whose middle steps fold into "..." starts
// its menu once:
//
//   import { initBreadcrumb } from "./breadcrumb.js";
//   document.querySelectorAll('[data-midone="breadcrumb"]').forEach((el) => initBreadcrumb(el));
//
// The folded steps are data-midone-part="item" links, each with its href as data-value.
// With a client-side router, initBreadcrumb(el, { navigate: (href) => router.go(href) })
// opens every link of the trail through it.
import * as zag from "@zag-js/menu";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes breadcrumb (written by npm run sync from spec/breadcrumb.js: change them there)
const classes = {
  list: "flex flex-wrap items-center gap-1.5 text-muted-foreground",
  item: "inline-flex items-center",
  link: "rounded-item transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring hover:text-foreground",
  current: "font-medium text-foreground",
  separator: "flex [&>svg]:size-3.5 rtl:[&>svg]:-scale-x-100",
  more: "flex h-6 cursor-pointer items-center rounded-item px-1 transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent hover:text-foreground data-[state=open]:bg-accent data-[state=open]:text-foreground [&>svg]:size-4",
  positioner: "z-50",
  content: "min-w-40 p-1.5 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  menuItem: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
};
// @end

export { classes };

let count = 0;

/** Starts the "..." menu in `nav` (a <nav data-midone="breadcrumb">), if it has one, and navigate if given. Returns a function that stops it. */
export function initBreadcrumb(nav, { navigate } = {}) {
  const part = (name) => nav.querySelector(`[data-midone-part="${name}"]`);
  // A plain click goes through navigate; one meant for a new tab stays the browser's.
  const follow = (event) => {
    const href = event.target.closest("a")?.getAttribute("href");
    if (!href || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(href);
  };
  if (navigate) nav.addEventListener("click", follow);
  const unfollow = () => navigate && nav.removeEventListener("click", follow);
  if (!part("trigger")) return unfollow;
  const service = new VanillaMachine(zag.machine, { id: nav.id || `midone-breadcrumb-${++count}`, dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr", ...(navigate && { navigate: (d) => navigate(d.node.getAttribute("href")) }) });
  const items = [...nav.querySelectorAll('[data-midone-part="item"]')].map((el) => ({ el, value: el.dataset.value }));
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(part("trigger"), api.getTriggerProps());
    spreadProps(part("positioner"), api.getPositionerProps());
    spreadProps(part("content"), api.getContentProps());
    for (const { el, value } of items) spreadProps(el, api.getItemProps({ value }));
  };
  render();
  service.subscribe(render);
  service.start();
  return () => {
    unfollow();
    service.stop();
  };
}
