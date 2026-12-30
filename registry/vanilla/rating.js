// Rating for plain HTML, Laravel Blade and Django. Copy the markup from rating.html (a star per
// item), then start each one on the page:
//
//   import { initRating } from "./rating.js";
//   document.querySelectorAll('[data-midone="rating"]').forEach((el) => initRating(el, { onValueChange: (v) => save(v) }));
//
// data-value sets the score, data-allow-half takes half stars, data-read-only only shows it.
import * as zag from "@zag-js/rating-group";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes rating (written by npm run sync from spec/rating.js: change them there)
const classes = {
  root: "grid gap-1.5",
  label: "text-sm font-medium",
  control: "flex items-center gap-0.5",
  item: "group/star relative grid cursor-pointer place-items-center rounded-item text-foreground/15 outline-none transition-[scale] duration-150 ease-spring hover:scale-115 focus-visible:ring-3 focus-visible:ring-ring data-readonly:cursor-default data-readonly:hover:scale-100 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  size: {
    sm: "[&_svg]:size-4",
    md: "[&_svg]:size-5",
    lg: "[&_svg]:size-6",
  },
  star: "fill-current",
  lit: "absolute inset-0 m-auto fill-current text-warning opacity-0 transition-opacity duration-150 group-data-highlighted/star:opacity-100 group-data-half/star:[clip-path:inset(0_50%_0_0)] rtl:group-data-half/star:[clip-path:inset(0_0_0_50%)]",
};
// @end
export { classes };

let count = 0;

/** Starts the rating in `root`. Returns a function that stops it. */
export function initRating(root, { onValueChange } = {}) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const items = [...root.querySelectorAll('[data-midone-part="item"]')];
  const hidden = part("hidden-input");
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-rating-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    count: items.length,
    defaultValue: Number(root.dataset.value ?? 0),
    allowHalf: root.hasAttribute("data-allow-half"),
    readOnly: root.hasAttribute("data-read-only"),
    disabled: root.hasAttribute("data-disabled"),
    name: hidden?.getAttribute("name") ?? undefined,
    onValueChange: (d) => onValueChange?.(d.value),
  });
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    if (part("label")) spreadProps(part("label"), api.getLabelProps());
    spreadProps(part("control"), api.getControlProps());
    items.forEach((el, i) => spreadProps(el, api.getItemProps({ index: i + 1 })));
    if (hidden) spreadProps(hidden, api.getHiddenInputProps());
  };
  render();
  service.subscribe(render);
  service.start();
  return () => service.stop();
}
