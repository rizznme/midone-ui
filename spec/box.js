// Box: Midone's card, optionally "raised" with one or two layers showing under it. A raised
// box is its own stacking context (isolate), so its layers sit under it and not under
// whatever panel it is on. The layers take the card's own bottom color (card under the
// accent its gradient ends in), so they read as the same card stacked behind.
import { card } from "./_parts.js";

export const name = "box";

const layer1 = "isolate mb-3 before:absolute before:inset-x-2.5 before:-bottom-[11px] before:-z-1 before:h-[10px] before:rounded-b-box before:border-x before:border-b before:border-border before:bg-card before:bg-linear-to-b before:from-accent before:to-accent before:shadow-box";
export const classes = {
  base: `relative ${card} p-5 outline-none`,
  raised: {
    none: "",
    single: layer1,
    double: `${layer1.replace("mb-3", "mb-5")} after:absolute after:inset-x-5 after:-bottom-[21px] after:-z-2 after:h-[10px] after:rounded-b-box after:border-x after:border-b after:border-border after:bg-card after:bg-linear-to-b after:from-accent after:to-accent after:opacity-70 after:shadow-box`,
  },
};

export const combinations = (c) => Object.values(c.raised).map((r) => [c.base, r]);

export const snippets = (c) =>
  Object.entries(c.raised).map(([k, r]) => `<div data-midone="box" class="${[c.base, r].filter(Boolean).join(" ")}">Raised: ${k}</div>`).join("\n\n");
