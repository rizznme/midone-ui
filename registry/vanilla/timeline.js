// Timeline for plain HTML, Laravel Blade and Django: no script needed, copy the markup
// from timeline.html, one <li> per event. The classes are here for pages that build it
// in JavaScript.

// @midone-classes timeline (written by npm run sync from spec/timeline.js: change them there)
const classes = {
  list: "grid",
  item: "group grid grid-cols-[0.75rem_minmax(0,1fr)] gap-x-4",
  marker: "flex flex-col items-center",
  dot: "mt-1.5 size-2.5 shrink-0 rounded-full ring-4",
  variant: {
    primary: "bg-primary ring-primary/15",
    secondary: "bg-secondary ring-secondary/15",
    success: "bg-success ring-success/15",
    danger: "bg-danger ring-danger/15",
    pending: "bg-pending ring-pending/15",
    warning: "bg-warning ring-warning/15",
  },
  line: "mt-2 w-px flex-1 bg-border group-last:hidden",
  body: "grid gap-0.5 pb-5 group-last:pb-0",
  title: "font-medium text-foreground",
  description: "text-[13px] text-muted-foreground",
  extra: "py-2 empty:hidden",
  time: "text-xs text-muted-foreground",
};
// @end

export { classes };
