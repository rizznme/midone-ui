// Button: the classes, written once. `npm run sync` copies them as plain text into
// the React, Vue, Svelte and Vanilla files, so each one shows every class it uses
// (for people and for AI) and all four always match.
//
// Tailwind only finds class names written out in full, so every combination is
// spelled out below rather than built from pieces.

export const name = "button";

export const classes = {
  base: "relative isolate inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium cursor-pointer transition-colors outline-none focus-visible:ring-3 focus-visible:ring-foreground/15 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:stroke-2 before:absolute before:-z-1 before:rounded-[inherit] after:absolute after:-z-1",
  size: {
    sm: "h-8 px-2.5 text-xs rounded-(--radius)",
    md: "h-9 px-3.5 text-sm rounded-(--radius)",
    lg: "h-10 px-4.5 text-base rounded-(--radius)",
    xl: "h-12 px-5.5 text-lg rounded-(--radius)",
  },
  // How it is drawn, whatever its color.
  look: {
    filled: "shadow-md/5 dark:outline-2 dark:outline-black/30 before:inset-0 before:bg-linear-to-b before:from-white/40 before:to-white/5 hover:before:from-white/50 after:inset-[2px] after:bg-linear-to-b after:to-white/8 after:rounded-[calc(var(--radius)*0.7)] dark:before:from-black/50 dark:before:to-black/70 dark:hover:before:from-black/40 dark:after:from-black/30 dark:after:to-black/10",
    outline: "shadow-md/5 bg-background before:inset-0 before:border after:hidden",
    flat: "shadow-md/5 before:inset-0 hover:before:bg-white/5 after:hidden",
    text: "shadow-none bg-transparent before:hidden after:hidden hover:bg-foreground/5",
  },
  // Its color, per look.
  variant: {
    filled: {
      primary: "bg-primary text-primary-foreground after:from-primary/40",
      secondary: "bg-secondary text-secondary-foreground after:from-secondary/40",
      success: "bg-success text-success-foreground after:from-success/40",
      danger: "bg-danger text-danger-foreground after:from-danger/40",
      pending: "bg-pending text-pending-foreground after:from-pending/40",
      warning: "bg-warning text-warning-foreground after:from-warning/40",
      ghost: "bg-transparent text-foreground hover:bg-foreground/5 after:from-transparent",
    },
    outline: {
      primary: "text-primary before:bg-primary/10 hover:before:bg-primary/15 before:border-primary/40 dark:before:bg-primary/15 dark:hover:before:bg-primary/20 dark:before:border-primary/20",
      secondary: "text-secondary before:bg-secondary/10 hover:before:bg-secondary/15 before:border-secondary/40 dark:before:bg-secondary/15 dark:hover:before:bg-secondary/20 dark:before:border-secondary/20",
      success: "text-success before:bg-success/10 hover:before:bg-success/15 before:border-success/40 dark:before:bg-success/15 dark:hover:before:bg-success/20 dark:before:border-success/20",
      danger: "text-danger before:bg-danger/10 hover:before:bg-danger/15 before:border-danger/40 dark:before:bg-danger/15 dark:hover:before:bg-danger/20 dark:before:border-danger/20",
      pending: "text-pending before:bg-pending/10 hover:before:bg-pending/15 before:border-pending/40 dark:before:bg-pending/15 dark:hover:before:bg-pending/20 dark:before:border-pending/20",
      warning: "text-warning before:bg-warning/10 hover:before:bg-warning/15 before:border-warning/40 dark:before:bg-warning/15 dark:hover:before:bg-warning/20 dark:before:border-warning/20",
      ghost: "text-foreground before:bg-foreground/10 hover:before:bg-foreground/15 before:border-foreground/40 dark:before:bg-foreground/15 dark:hover:before:bg-foreground/20 dark:before:border-foreground/20",
    },
    flat: {
      primary: "bg-primary text-primary-foreground dark:before:bg-black/60 dark:hover:before:bg-black/55",
      secondary: "bg-secondary text-secondary-foreground dark:before:bg-black/60 dark:hover:before:bg-black/55",
      success: "bg-success text-success-foreground dark:before:bg-black/60 dark:hover:before:bg-black/55",
      danger: "bg-danger text-danger-foreground dark:before:bg-black/60 dark:hover:before:bg-black/55",
      pending: "bg-pending text-pending-foreground dark:before:bg-black/60 dark:hover:before:bg-black/55",
      warning: "bg-warning text-warning-foreground dark:before:bg-black/60 dark:hover:before:bg-black/55",
      ghost: "bg-transparent text-foreground",
    },
    text: {
      primary: "text-primary",
      secondary: "text-secondary",
      success: "text-success",
      danger: "text-danger",
      pending: "text-pending",
      warning: "text-warning",
      ghost: "text-foreground",
    },
  },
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
