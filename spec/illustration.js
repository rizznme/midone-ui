// Illustration: a dish or drink drawn in the Midone style (a fill in a lively food color with
// a line a step darker) on a softly tinted tile, in place of a product photo. The drawings
// live in registry/core/illustration.ts; this is the tile.
export const name = "illustration";

export const classes = {
  // The tile, with a fine ring standing a little off it (the gap in the card's color), like Avatar.
  root: "relative inline-flex aspect-square shrink-0 items-center justify-center overflow-hidden rounded-control ring-1 ring-border ring-offset-2 ring-offset-card",
  size: { sm: "size-10", md: "size-16", lg: "size-24", xl: "size-40" },
  // Lines keep one width on screen whatever the size (non-scaling strokes, 1px wide).
  svg: "size-full [&_*]:[vector-effect:non-scaling-stroke]",
  // The tile's tint, a quiet step of each dish's main color.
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

export const combinations = (c) => Object.values(c.size).flatMap((s) => Object.values(c.tint).map((t) => [c.root, s, t]));

export const snippets = (c) => `<!-- illustration: give it data-name (burger, latte, fries, pasta, donut, milkshake, sandwich,
     curry, wings, hotdog, cupcake, lemonade, coldbrew, noodles, salad, tea); illustration.js
     draws it and tints the tile. data-size: sm, md (the default), lg or xl. -->
<div data-midone="illustration" data-name="burger" role="img" aria-label="Burger" class="${c.root} ${c.size.md}"></div>`;
