// Image Compare: two pictures of the same thing, before and after, one over the other; a handle
// slides the line between them (registry/core/image-compare.ts draws and moves it).
export const name = "image-compare";

export const classes = {
  root: "relative w-full touch-none overflow-hidden rounded-box bg-muted select-none",
  image: "block h-full w-full object-cover",
  // The "before" picture lies over the "after" one, cut off at the line.
  before: "absolute inset-0 h-full w-full object-cover",
  line: "pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-card shadow-control",
  handle: "absolute top-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-card text-foreground shadow-popup outline-none transition-[scale] duration-150 ease-out hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring data-dragging:scale-110",
  // Before and After, in the top corners; each fades when the line comes close.
  tag: "pointer-events-none absolute top-3 rounded-full bg-background/75 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur transition-opacity duration-200",
};

export const snippets = (c) => `<!-- image-compare: data-before, data-after (picture addresses), data-before-alt, data-after-alt,
     data-value (where the line starts, 0 to 100), then initImageCompare(el). -->
<div data-midone="image-compare" class="${c.root} aspect-[4/3]"
  data-before="/photos/kitchen-before.jpg" data-before-alt="The kitchen before"
  data-after="/photos/kitchen-after.jpg" data-after-alt="The kitchen after"></div>`;
