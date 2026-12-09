// Box for plain HTML, Laravel Blade and Django: no script needed, copy the markup
// from box.html. The classes are here for pages that build it in JavaScript.

// @midone-classes box (written by npm run sync from spec/box.js: change them there)
const classes = {
  base: "relative rounded-box border border-border bg-card bg-linear-to-b from-transparent to-accent shadow-box p-5 outline-none",
  raised: {
    none: "",
    single: "mb-2.5 box-stack",
    double: "mb-[18px] box-stack-2",
  },
};
// @end

export { classes };
