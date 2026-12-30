// Skeleton: a quiet shape that pulses where something is still loading, sized like what will
// take its place. Hidden from screen readers: say "Loading" once on the area instead.
export const name = "skeleton";

export const classes = {
  base: "animate-pulse bg-muted",
  // A line or a block, or a circle where an avatar will be.
  shape: { box: "rounded-control", circle: "rounded-full" },
};

export const combinations = (c) => Object.values(c.shape).map((shape) => [c.base, shape]);

export const snippets = (c) => `<!-- skeleton: give each the size of what it stands in for -->
<div class="flex items-center gap-3" role="status" aria-busy="true" aria-label="Loading">
  <div data-midone="skeleton" aria-hidden="true" class="${c.base} ${c.shape.circle} size-10"></div>
  <div class="flex flex-col gap-2">
    <div data-midone="skeleton" aria-hidden="true" class="${c.base} ${c.shape.box} h-4 w-48"></div>
    <div data-midone="skeleton" aria-hidden="true" class="${c.base} ${c.shape.box} h-4 w-32"></div>
  </div>
</div>`;
