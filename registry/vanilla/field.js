// For plain HTML, Laravel Blade and Django: no script needed, copy the markup from
// field.html. The classes are here for pages that build it in JavaScript.

// @midone-classes field (written by npm run sync from spec/field.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-2 data-invalid:[&_[data-part=label]]:text-danger",
  label: "font-medium",
  description: "text-sm leading-normal text-muted-foreground",
  error: "text-sm text-danger",
};
// @end

export { classes };
