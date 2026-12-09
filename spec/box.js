// Box: Midone's card, optionally "raised": one or two cards stacked behind it, like a
// deck (box-stack and box-stack-2, in midone.css).
import { card } from "./_parts.js";

export const name = "box";

export const classes = {
  base: `relative ${card} p-5 outline-none`,
  raised: {
    none: "",
    single: "mb-2.5 box-stack",
    double: "mb-[18px] box-stack-2",
  },
};

export const combinations = (c) => Object.values(c.raised).map((r) => [c.base, r]);

export const snippets = (c) =>
  Object.entries(c.raised).map(([k, r]) => `<div data-midone="box" class="${[c.base, r].filter(Boolean).join(" ")}">Raised: ${k}</div>`).join("\n\n");
