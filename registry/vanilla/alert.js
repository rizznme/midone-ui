// Alert for plain HTML, Laravel Blade and Django: copy the markup from alert.html. Its
// close button removes it with one inline line, so no script is needed. The classes are
// here for pages that build alerts in JavaScript.

// @midone-classes alert (written by npm run sync from spec/alert.js: change them there)
const classes = {
  base: "relative isolate flex flex-col gap-1 rounded-box px-5 py-4 has-[>[data-part=icon]]:ps-14 has-[>[data-part=close]]:pe-14 before:absolute before:-z-1 before:rounded-[inherit]",
  look: {
    filled: "shadow-raised before:inset-0 before:bg-linear-to-b",
    outline: "shadow-control bg-card before:inset-0 before:border",
    flat: "shadow-none before:inset-0",
    text: "shadow-none bg-transparent before:hidden",
  },
  variant: {
    filled: {
      primary: "bg-primary text-primary-foreground before:from-white/8 before:to-white/8 dark:before:from-white/12 dark:before:to-transparent",
      secondary: "bg-secondary text-secondary-foreground before:from-white/8 before:to-white/8 dark:before:from-white/12 dark:before:to-transparent",
      success: "bg-success text-success-foreground before:from-white/8 before:to-white/8 dark:before:from-white/12 dark:before:to-transparent",
      danger: "bg-danger text-danger-foreground before:from-white/8 before:to-white/8 dark:before:from-white/12 dark:before:to-transparent",
      pending: "bg-pending text-pending-foreground before:from-white/8 before:to-white/8 dark:before:from-white/12 dark:before:to-transparent",
      warning: "bg-warning text-warning-foreground before:from-white/8 before:to-white/8 dark:before:from-white/12 dark:before:to-transparent",
      ghost: "bg-card text-foreground before:from-transparent",
    },
    outline: {
      primary: "text-primary before:border-primary/30 before:bg-primary/10",
      secondary: "text-secondary before:border-secondary/30 before:bg-secondary/10",
      success: "text-success before:border-success/30 before:bg-success/10",
      danger: "text-danger before:border-danger/30 before:bg-danger/10",
      pending: "text-pending before:border-pending/30 before:bg-pending/10",
      warning: "text-warning before:border-warning/30 before:bg-warning/10",
      ghost: "text-foreground before:border-input",
    },
    flat: {
      primary: "bg-primary text-primary-foreground",
      secondary: "bg-secondary text-secondary-foreground",
      success: "bg-success text-success-foreground",
      danger: "bg-danger text-danger-foreground",
      pending: "bg-pending text-pending-foreground",
      warning: "bg-warning text-warning-foreground",
      ghost: "bg-muted text-foreground",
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
  icon: "absolute start-5 top-4 flex [&>svg]:size-5",
  title: "font-medium",
  description: "opacity-80",
  close: "absolute end-3 top-3 flex size-7 cursor-pointer items-center justify-center rounded-item opacity-70 outline-none hover:bg-current/10 hover:opacity-100 focus-visible:ring-3 focus-visible:ring-current/20 [&>svg]:size-4",
};
// @end

export { classes };
