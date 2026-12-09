// Box: Midone's card, optionally "raised" with one or two layers showing under it.
import { card } from "./_parts.js";

export const name = "box";

const layer1 = "mb-3 before:absolute before:inset-x-2.5 before:-bottom-[11px] before:-z-1 before:h-[10px] before:rounded-b-box before:border-x before:border-b before:border-border before:bg-card before:opacity-60 before:shadow-box dark:before:opacity-100";
export const classes = {
  base: `relative ${card} p-5 outline-none`,
  raised: {
    none: "",
    single: layer1,
    double: `${layer1.replace("mb-3", "mb-5")} after:absolute after:inset-x-5 after:-bottom-[21px] after:-z-2 after:h-[10px] after:rounded-b-box after:border-x after:border-b after:border-border after:bg-card after:opacity-50 after:shadow-box dark:after:opacity-90`,
  },
};

export const combinations = (c) => Object.values(c.raised).map((r) => [c.base, r]);

export const snippets = (c) =>
  Object.entries(c.raised).map(([k, r]) => `<div data-midone="box" class="${[c.base, r].filter(Boolean).join(" ")}">Raised: ${k}</div>`).join("\n\n");
