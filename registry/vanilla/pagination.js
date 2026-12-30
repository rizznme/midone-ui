// Pagination for plain HTML, Laravel Blade and Django. Put the empty <nav> from
// pagination.html where it goes, then start it; the buttons are written for you:
//
//   import { initPagination } from "./pagination.js";
//   document.querySelectorAll('[data-midone="pagination"]').forEach((el) =>
//     initPagination(el, { onPageChange: (page) => location.assign("?page=" + page) }));
//
// On the <nav>: data-count (items in all), data-page-size, data-default-page, data-sibling-count.
import * as zag from "@zag-js/pagination";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes pagination (written by npm run sync from spec/pagination.js: change them there)
const classes = {
  root: "flex flex-wrap items-center gap-1",
  item: "inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-control px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent data-selected:border data-selected:border-border data-selected:bg-card data-selected:font-medium data-selected:shadow-control",
  step: "inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-control px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent gap-1 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:bg-transparent [&>svg]:size-4 rtl:[&>svg]:-scale-x-100",
  ellipsis: "inline-flex h-9 min-w-9 items-center justify-center text-sm text-muted-foreground",
};
// @end

export { classes };

const PREV = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6" /></svg>';
const NEXT = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg>';
let count = 0;

/** Starts the pagination in `root` (a <nav data-midone="pagination">). Returns a function that stops it. */
export function initPagination(root, { onPageChange } = {}) {
  const num = (k, d) => (root.dataset[k] !== undefined ? Number(root.dataset[k]) : d);
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-pagination-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    count: num("count", 0),
    pageSize: num("pageSize", 10),
    defaultPage: num("defaultPage", 1),
    siblingCount: num("siblingCount", 1),
    onPageChange: (d) => onPageChange?.(d.page),
  });
  root.classList.add(...classes.root.split(" "));
  const prev = document.createElement("button");
  prev.className = classes.step;
  prev.innerHTML = PREV;
  const next = document.createElement("button");
  next.className = classes.step;
  next.innerHTML = NEXT;
  let shape = "";
  let middle = [];
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    // The buttons are rebuilt only when the row of pages changes shape, never on a click
    // that leaves it the same: replacing a button under the pointer loses the click.
    const now = api.pages.map((p) => (p.type === "page" ? p.value : "…")).join(",");
    if (now !== shape) {
      shape = now;
      middle = api.pages.map((p) => {
        const el = document.createElement(p.type === "page" ? "button" : "span");
        el.className = p.type === "page" ? classes.item : classes.ellipsis;
        el.textContent = p.type === "page" ? String(p.value) : "…";
        return el;
      });
      root.replaceChildren(prev, ...middle, next);
    }
    spreadProps(prev, api.getPrevTriggerProps());
    spreadProps(next, api.getNextTriggerProps());
    api.pages.forEach((p, index) => spreadProps(middle[index], p.type === "page" ? api.getItemProps(p) : api.getEllipsisProps({ index })));
  };
  render();
  service.subscribe(render);
  service.start();
  return () => service.stop();
}
