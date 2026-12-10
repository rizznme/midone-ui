// The look and colors Button, Badge and Alert share: four looks (how it is drawn) and
// seven colors per look. Not a component itself (sync skips files starting with _).

// A filled color's ::before. Light mode: an even 8% white over the color (14% on hover), so it
// reads as one flat color next to an outline button. Dark mode: a sheen fading down the button.
const SHEEN =
  "before:from-white/8 before:to-white/8 hover:before:from-white/14 hover:before:to-white/14 dark:before:from-white/12 dark:before:to-transparent dark:hover:before:from-white/20 dark:hover:before:to-transparent";

export const surface = () => ({
  // How it is drawn, whatever its color.
  look: {
    // A solid color with a fine rim drawn inside its box (so it is exactly as tall as an
    // outline button), lit along its top edge; pressed, it sinks. The ::before tints it, per variant.
    filled: "shadow-raised before:inset-0 before:bg-linear-to-b active:translate-y-px active:shadow-pressed active:before:opacity-0",
    outline: "shadow-control bg-card before:inset-0 before:border",
    // The same solid color, without the depth.
    flat: "shadow-none before:inset-0",
    text: "shadow-none bg-transparent before:hidden hover:bg-accent",
  },
  // Its color, per look. Tints are the color at 10% (15% on hover) with a 30% edge.
  variant: {
    filled: {
      primary: `bg-primary text-primary-foreground ${SHEEN}`,
      secondary: `bg-secondary text-secondary-foreground ${SHEEN}`,
      success: `bg-success text-success-foreground ${SHEEN}`,
      danger: `bg-danger text-danger-foreground ${SHEEN}`,
      pending: `bg-pending text-pending-foreground ${SHEEN}`,
      warning: `bg-warning text-warning-foreground ${SHEEN}`,
      ghost: "bg-card text-foreground before:from-transparent hover:before:bg-accent",
    },
    outline: {
      primary: "text-primary before:border-primary/30 before:bg-primary/10 hover:before:bg-primary/15",
      secondary: "text-secondary before:border-secondary/30 before:bg-secondary/10 hover:before:bg-secondary/15",
      success: "text-success before:border-success/30 before:bg-success/10 hover:before:bg-success/15",
      danger: "text-danger before:border-danger/30 before:bg-danger/10 hover:before:bg-danger/15",
      pending: "text-pending before:border-pending/30 before:bg-pending/10 hover:before:bg-pending/15",
      warning: "text-warning before:border-warning/30 before:bg-warning/10 hover:before:bg-warning/15",
      ghost: "text-foreground before:border-input hover:before:bg-accent",
    },
    flat: {
      primary: "bg-primary text-primary-foreground hover:before:bg-white/10",
      secondary: "bg-secondary text-secondary-foreground hover:before:bg-white/10",
      success: "bg-success text-success-foreground hover:before:bg-white/10",
      danger: "bg-danger text-danger-foreground hover:before:bg-white/10",
      pending: "bg-pending text-pending-foreground hover:before:bg-white/10",
      warning: "bg-warning text-warning-foreground hover:before:bg-white/10",
      ghost: "bg-muted text-foreground hover:before:bg-accent",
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
});
