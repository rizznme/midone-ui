// Input and Textarea for plain HTML, Laravel Blade and Django: no script needed,
// copy the markup from input.html. This is for pages that build fields in JavaScript.

// @midone-classes input (written by npm run sync from spec/input.js: change them there)
const classes = {
  input: {
    base: "flex w-full min-w-0 rounded-control border border-input bg-card px-3 shadow-control transition-[box-shadow,border-color] duration-150 ease-out outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring aria-invalid:border-danger aria-invalid:ring-danger/20 disabled:cursor-not-allowed disabled:opacity-50 file:me-3 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
    size: {
      sm: "h-8 text-xs",
      md: "h-9 text-sm",
      lg: "h-10 text-base",
      xl: "h-12 text-lg",
    },
  },
  textarea: {
    base: "flex w-full min-w-0 rounded-control border border-input bg-card px-3 shadow-control transition-[box-shadow,border-color] duration-150 ease-out outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring aria-invalid:border-danger aria-invalid:ring-danger/20 disabled:cursor-not-allowed disabled:opacity-50 field-sizing-content py-2",
    size: {
      sm: "min-h-12 text-xs",
      md: "min-h-16 text-sm",
    },
  },
};
// @end

/** inputClass({ size: "lg" }) */
export const inputClass = ({ size = "md" } = {}) => `${classes.input.base} ${classes.input.size[size]}`;
/** textareaClass({ size: "sm" }) */
export const textareaClass = ({ size = "md" } = {}) => `${classes.textarea.base} ${classes.textarea.size[size]}`;
