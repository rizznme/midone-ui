// Breadcrumb for plain HTML, Laravel Blade and Django: no script needed, copy the markup
// from breadcrumb.html. The classes are here for pages that build it in JavaScript.

// @midone-classes breadcrumb (written by npm run sync from spec/breadcrumb.js: change them there)
const classes = {
  list: "flex flex-wrap items-center gap-1.5 text-foreground/70",
  item: "inline-flex items-center",
  link: "rounded-md outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-foreground/15",
  current: "font-medium text-foreground",
  separator: "flex opacity-60 [&>svg]:size-3.5",
};
// @end

export { classes };
