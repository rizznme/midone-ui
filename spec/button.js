// Button: the classes, written once. `npm run sync` copies them as plain text into
// the React, Vue, Svelte and Vanilla files, so each one shows every class it uses
// (for people and for AI) and all four always match.
//
// Tailwind only finds class names written out in full, so every combination is
// spelled out below rather than built from pieces.

import { surface } from "./_surface.js";

export const name = "button";

export const classes = {
  base: "relative isolate inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium cursor-pointer transition-colors outline-none focus-visible:ring-3 focus-visible:ring-foreground/15 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:stroke-2 before:absolute before:-z-1 before:rounded-[inherit] after:absolute after:-z-1",
  size: {
    sm: "h-8 px-2.5 text-xs rounded-(--radius)",
    md: "h-9 px-3.5 text-sm rounded-(--radius)",
    lg: "h-10 px-4.5 text-base rounded-(--radius)",
    xl: "h-12 px-5.5 text-lg rounded-(--radius)",
  },
  ...surface("after:rounded-[calc(var(--radius)*0.7)]"),
};

export const defaults = { variant: "primary", look: "filled", size: "md" };

// The markup to copy into plain HTML, Blade or Django, one line per kind.
export const snippets = (c) => {
  const cls = (variant, look, size) => [c.base, c.size[size], c.look[look], c.variant[look][variant]].join(" ");
  const lines = [];
  for (const look of Object.keys(c.look)) {
    lines.push(`\n<!-- ${look} -->`);
    for (const variant of Object.keys(c.variant[look])) lines.push(`<button type="button" data-midone="button" class="${cls(variant, look, "md")}">${variant[0].toUpperCase() + variant.slice(1)}</button>`);
  }
  lines.push(`\n<!-- sizes -->`);
  for (const size of Object.keys(c.size)) lines.push(`<button type="button" data-midone="button" class="${cls("primary", "filled", size)}">Size ${size}</button>`);
  return lines.join("\n").trim();
};

// Every way the classes can be put together, to check none of them clash.
export const combinations = (c) =>
  Object.keys(c.look).flatMap((look) =>
    Object.keys(c.variant[look]).flatMap((variant) => Object.keys(c.size).map((size) => [c.base, c.size[size], c.look[look], c.variant[look][variant]])),
  );
