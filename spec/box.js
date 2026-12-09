// Box: Midone's card, optionally "raised" with one or two layers showing under it.
export const name = "box";

const layer1 = "mb-3 before:absolute before:inset-x-2.5 before:-bottom-[11px] before:-z-1 before:h-[10px] before:rounded-b-xl before:border-x before:border-b before:border-foreground/10 before:bg-background before:opacity-60 before:shadow-md/5 dark:before:opacity-100";
export const classes = {
  base: "relative rounded-xl border border-foreground/10 bg-background bg-linear-to-b from-transparent to-foreground/3 p-5 shadow-md/5 outline-none dark:to-foreground/5",
  raised: {
    none: "",
    single: layer1,
    double: `${layer1.replace("mb-3", "mb-5")} after:absolute after:inset-x-5 after:-bottom-[21px] after:-z-2 after:h-[10px] after:rounded-b-xl after:border-x after:border-b after:border-foreground/10 after:bg-background after:opacity-50 after:shadow-md/5 dark:after:opacity-90`,
  },
};

export const combinations = (c) => Object.values(c.raised).map((r) => [c.base, r]);

export const snippets = (c) =>
  Object.entries(c.raised).map(([k, r]) => `<div data-midone="box" class="${[c.base, r].filter(Boolean).join(" ")}">Raised: ${k}</div>`).join("\n\n");
