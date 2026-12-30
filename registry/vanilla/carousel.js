// Carousel for plain HTML, Laravel Blade and Django. Copy the markup from carousel.html
// (one data-midone-part="item" per slide), then start it; the pills are written for you:
//
//   import { initCarousel } from "./carousel.js";
//   document.querySelectorAll('[data-midone="carousel"]').forEach((el) => initCarousel(el));
//
// On the root: data-loop, data-autoplay, data-slides-per-page, data-spacing ("16px").
import * as zag from "@zag-js/carousel";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes carousel (written by npm run sync from spec/carousel.js: change them there)
const classes = {
  root: "relative flex w-full flex-col gap-3",
  itemGroup: "overflow-hidden rounded-box",
  item: "relative overflow-hidden rounded-box [&>img]:size-full [&>img]:object-cover",
  control: "flex items-center justify-between gap-3",
  prev: "flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card shadow-control outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50 [&>svg]:size-4 rtl:[&>svg]:-scale-x-100",
  next: "flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card shadow-control outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50 [&>svg]:size-4 rtl:[&>svg]:-scale-x-100",
  indicatorGroup: "flex items-center gap-1.5",
  indicator: "h-1.5 w-4 cursor-pointer rounded-full bg-input transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring data-current:w-8 data-current:bg-primary",
};
// @end

export { classes };

let count = 0;

/** Starts the carousel in `root` (a <div data-midone="carousel">). Returns a function that stops it. */
export function initCarousel(root, { onPageChange } = {}) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const items = [...root.querySelectorAll('[data-midone-part="item"]')];
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-carousel-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    slideCount: items.length,
    slidesPerPage: Number(root.dataset.slidesPerPage ?? 1),
    spacing: root.dataset.spacing ?? "16px",
    loop: root.hasAttribute("data-loop"),
    autoplay: root.hasAttribute("data-autoplay"),
    onPageChange: (d) => onPageChange?.(d.page),
  });
  const group = part("indicator-group");
  let pills = [];
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    spreadProps(part("item-group"), api.getItemGroupProps());
    items.forEach((el, index) => spreadProps(el, api.getItemProps({ index })));
    spreadProps(part("control"), api.getControlProps());
    spreadProps(part("prev"), api.getPrevTriggerProps());
    spreadProps(part("next"), api.getNextTriggerProps());
    spreadProps(group, api.getIndicatorGroupProps());
    // One pill per page, written again only when the number of pages changes.
    if (pills.length !== api.pageSnapPoints.length) {
      pills = api.pageSnapPoints.map(() => Object.assign(document.createElement("button"), { className: classes.indicator }));
      group.replaceChildren(...pills);
    }
    pills.forEach((el, index) => spreadProps(el, api.getIndicatorProps({ index })));
  };
  render();
  service.subscribe(render);
  service.start();
  return () => service.stop();
}
