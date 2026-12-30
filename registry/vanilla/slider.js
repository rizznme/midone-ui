// Slider for plain HTML, Laravel Blade and Django. Copy the markup from slider.html (one
// thumb per value), then start them once:
//
//   import { initSlider } from "./slider.js";
//   document.querySelectorAll('[data-midone="slider"]').forEach((el) => initSlider(el));
//
// On the root: data-min, data-max, data-step, data-default-value ("40", or "20 80" for a range).
import * as zag from "@zag-js/slider";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

// @midone-classes slider (written by npm run sync from spec/slider.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-3 data-disabled:opacity-50",
  head: "flex items-center justify-between text-xs",
  label: "font-medium",
  valueText: "text-muted-foreground tabular-nums",
  control: "relative flex h-4 items-center",
  track: "relative h-1 w-full overflow-hidden rounded-full bg-muted",
  range: "absolute h-full rounded-full bg-primary",
  thumb: "size-3.5 cursor-grab rounded-full border-2 border-primary bg-card shadow-control outline-none transition-[scale,box-shadow] duration-150 ease-out hover:scale-110 data-dragging:scale-125 data-dragging:cursor-grabbing data-focus-visible:ring-3 data-focus-visible:ring-ring",
};
// @end

export { classes };

let count = 0;

/** Starts the slider in `root` (a <div data-midone="slider">). Returns a function that stops it. */
export function initSlider(root, { onValueChange } = {}) {
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const num = (k, d) => (root.dataset[k] !== undefined ? Number(root.dataset[k]) : d);
  const min = num("min", 0);
  const thumbs = [...root.querySelectorAll('[data-midone-part="thumb"]')];
  const input = thumbs[0]?.querySelector('[data-midone-part="input"]');
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-slider-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    defaultValue: root.dataset.defaultValue ? root.dataset.defaultValue.split(" ").map(Number) : [min],
    min,
    max: num("max", 100),
    step: num("step", 1),
    name: input?.getAttribute("name") ?? undefined,
    disabled: root.hasAttribute("data-disabled"),
    onValueChange: (d) => onValueChange?.(thumbs.length > 1 ? d.value : d.value[0]),
  });
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    spreadProps(root, api.getRootProps());
    if (part("label")) spreadProps(part("label"), api.getLabelProps());
    const out = part("value-text");
    if (out) {
      spreadProps(out, api.getValueTextProps());
      const text = api.value.join("–");
      if (out.textContent !== text) out.textContent = text;
    }
    spreadProps(part("control"), api.getControlProps());
    spreadProps(part("track"), api.getTrackProps());
    spreadProps(part("range"), api.getRangeProps());
    thumbs.forEach((el, index) => {
      spreadProps(el, api.getThumbProps({ index }));
      spreadProps(el.querySelector('[data-midone-part="input"]'), api.getHiddenInputProps({ index }));
    });
  };
  render();
  service.subscribe(render);
  service.start();
  return () => service.stop();
}
