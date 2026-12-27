// Rating: stars to pick a score from, or to show one (read only). Zag's rating-group machine
// lights the stars up to the one hovered, and takes the arrow keys; half stars when asked.
export const name = "rating";

export const classes = {
  root: "grid gap-1.5",
  label: "text-sm font-medium",
  control: "flex items-center gap-0.5",
  item: "group/star relative grid cursor-pointer place-items-center rounded-item text-foreground/15 outline-none transition-[scale] duration-150 ease-spring hover:scale-115 focus-visible:ring-3 focus-visible:ring-ring data-readonly:cursor-default data-readonly:hover:scale-100 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  size: { sm: "[&_svg]:size-4", md: "[&_svg]:size-5", lg: "[&_svg]:size-6" },
  // The star twice: the empty one, and the lit one over it (cut in half for a half star).
  star: "fill-current",
  lit: "absolute inset-0 m-auto fill-current text-warning opacity-0 transition-opacity duration-150 group-data-highlighted/star:opacity-100 group-data-half/star:[clip-path:inset(0_50%_0_0)] rtl:group-data-half/star:[clip-path:inset(0_0_0_50%)]",
};

export const combinations = (c) => Object.values(c.size).map((s) => [c.item, s]);

const star = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95z"/></svg>`;
export const snippets = (c) => `<div data-midone="rating" class="${c.root}" data-count="5" data-value="4">
  <label data-midone-part="label" class="${c.label}">How was it?</label>
  <div data-midone-part="control" class="${c.control}">
${Array.from({ length: 5 }, (_, i) => `    <span data-midone-part="item" data-index="${i + 1}" class="${c.item} ${c.size.md}">${star.replace("<svg", `<svg class="${c.star}"`)}${star.replace("<svg", `<svg class="${c.lit}"`)}</span>`).join("\n")}
  </div>
  <input data-midone-part="hidden-input" name="rating" />
</div>`;
