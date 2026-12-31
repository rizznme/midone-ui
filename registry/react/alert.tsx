import { useState, type ReactNode } from "react";
import { cn } from "./cn";

// @midone-classes alert (written by npm run sync from spec/alert.js: change them there)
const classes = {
  base: "relative isolate grid grid-cols-[auto_minmax(0,1fr)] gap-x-2.5 gap-y-1 rounded-box px-5 py-4 has-[>[data-part=close]]:pe-14 before:absolute before:-z-1 before:rounded-[inherit]",
  look: {
    filled: "shadow-raised before:inset-0 before:bg-linear-to-b",
    outline: "shadow-control bg-card before:inset-0 before:border [&>[data-part=title]]:text-[color-mix(in_oklab,currentColor_70%,var(--color-foreground))]",
    flat: "shadow-none before:inset-0",
    text: "shadow-none bg-transparent before:hidden [&>[data-part=title]]:text-[color-mix(in_oklab,currentColor_70%,var(--color-foreground))]",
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
      primary: "text-primary before:border-primary/30 before:bg-primary/10 dark:before:bg-primary/6 dark:before:border-primary/20",
      secondary: "text-secondary before:border-secondary/30 before:bg-secondary/10 dark:before:bg-secondary/6 dark:before:border-secondary/20",
      success: "text-success before:border-success/30 before:bg-success/10 dark:before:bg-success/6 dark:before:border-success/20",
      danger: "text-danger before:border-danger/30 before:bg-danger/10 dark:before:bg-danger/6 dark:before:border-danger/20",
      pending: "text-pending before:border-pending/30 before:bg-pending/10 dark:before:bg-pending/6 dark:before:border-pending/20",
      warning: "text-warning before:border-warning/30 before:bg-warning/10 dark:before:bg-warning/6 dark:before:border-warning/20",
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
  icon: "flex h-[1lh] items-center [&>svg]:size-4",
  title: "col-span-full font-medium [[data-part=icon]+&]:col-span-1",
  description: "col-span-full text-[0.8125rem] opacity-90 [[data-part=icon]+&]:col-span-1",
  actions: "col-span-full mt-2 flex flex-wrap gap-2",
  close: "absolute end-3 top-3 flex size-7 cursor-pointer items-center justify-center rounded-item opacity-70 outline-none hover:bg-current/10 hover:opacity-100 focus-visible:ring-3 focus-visible:ring-current/20 [&>svg]:size-4",
} as const;
// @end

export type AlertProps = {
  id?: string;
  tabIndex?: number;
  title?: ReactNode;
  children?: ReactNode;
  icon?: ReactNode;
  /** Buttons that fix what the alert says, shown under it. */
  actions?: ReactNode;
  variant?: keyof typeof classes.variant.filled;
  look?: keyof typeof classes.look;
  /** Shows a close button; the alert hides itself when it is pressed. */
  closable?: boolean;
  onClose?: () => void;
  className?: string;
};

/** <Alert variant="success" title="Store is live" closable>Buyers can order from now on.</Alert> */
export function Alert({ id, tabIndex, title, children, icon, actions, variant = "primary", look = "filled", closable, onClose, className }: AlertProps) {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div id={id} tabIndex={tabIndex} role="alert" data-midone="alert" className={cn(classes.base, classes.look[look], classes.variant[look][variant], className)}>
      {icon && <span data-part="icon" className={classes.icon}>{icon}</span>}
      {title && <div data-part="title" className={classes.title}>{title}</div>}
      {children && <div data-part="description" className={classes.description}>{children}</div>}
      {actions && <div data-part="actions" className={classes.actions}>{actions}</div>}
      {closable && (
        <button type="button" data-part="close" aria-label="Close" className={classes.close} onClick={() => { setOpen(false); onClose?.(); }}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
        </button>
      )}
    </div>
  );
}
