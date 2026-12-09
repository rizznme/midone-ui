// Breadcrumb for plain HTML, Laravel Blade and Django: no script needed, copy the markup
// from breadcrumb.html. The classes are here for pages that build it in JavaScript.

// @midone-classes breadcrumb (written by npm run sync from spec/breadcrumb.js: change them there)
const classes = {
  list: "flex flex-wrap items-center gap-1.5 text-muted-foreground",
  item: "inline-flex items-center",
  link: "rounded-item transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring hover:text-foreground",
  current: "font-medium text-foreground",
  separator: "flex [&>svg]:size-3.5",
};
// @end

export { classes };
