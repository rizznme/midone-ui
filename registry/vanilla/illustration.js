// Illustration for plain HTML, Laravel Blade and Django. Copy the tile from
// illustration.html, then this script draws the dish named in data-name and tints the tile.
//
//   import { initIllustration } from "./illustration.js";
//   document.querySelectorAll('[data-midone="illustration"]').forEach((el) => initIllustration(el));
//
// On the root: data-name (burger, latte, fries, ...), data-size (sm, md, lg, xl).
import { ILLUSTRATIONS } from "./illustration-core.js";

// @midone-classes illustration (written by npm run sync from spec/illustration.js: change them there)
const classes = {
  root: "relative inline-flex aspect-square shrink-0 items-center justify-center overflow-hidden rounded-control ring-1 ring-border ring-offset-2 ring-offset-card",
  size: {
    sm: "size-10",
    md: "size-16",
    lg: "size-24",
    xl: "size-40",
  },
  svg: "size-full [&_*]:[vector-effect:non-scaling-stroke]",
  tint: {
    burger: "bg-art-bun/18",
    latte: "bg-art-coffee/12",
    fries: "bg-art-red/12",
    pasta: "bg-art-yellow/22",
    donut: "bg-art-pink/22",
    milkshake: "bg-art-pink/18",
    sandwich: "bg-art-green/14",
    curry: "bg-art-orange/16",
    wings: "bg-art-orange/14",
    hotdog: "bg-art-red/12",
    cupcake: "bg-art-pink/18",
    lemonade: "bg-art-yellow/24",
    coldbrew: "bg-art-blue/22",
    noodles: "bg-art-green/16",
    salad: "bg-art-green/18",
    tea: "bg-art-bun/16",
  },
};
// @end

export { classes };

/** Draws the illustration named in `root`'s data-name and tints its tile. */
export function initIllustration(root) {
  const name = root.dataset.name;
  if (!ILLUSTRATIONS[name]) return;
  root.classList.add(...classes.tint[name].split(" "));
  if (!root.hasAttribute("role")) root.setAttribute("role", "img");
  if (!root.hasAttribute("aria-label")) root.setAttribute("aria-label", name);
  root.innerHTML = `<svg viewBox="0 0 64 64" fill="none" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" class="${classes.svg}">${ILLUSTRATIONS[name]}</svg>`;
}
