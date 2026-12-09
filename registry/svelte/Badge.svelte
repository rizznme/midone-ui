<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import { cn } from "./cn";

  // @midone-classes badge (written by npm run sync from spec/badge.js: change them there)
  const classes = {
    base: "relative isolate inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-lg px-2 py-0.5 text-xs font-medium [&_svg]:size-3.5 [&_svg]:shrink-0 before:absolute before:-z-1 before:rounded-[inherit] after:absolute after:-z-1",
    look: {
      filled: "shadow-md/5 dark:outline-2 dark:outline-black/30 before:inset-0 before:bg-linear-to-b before:from-white/40 before:to-white/5 after:inset-[2px] after:bg-linear-to-b after:to-white/8 after:rounded-[calc(0.5rem-2px)] dark:before:from-black/50 dark:before:to-black/70 dark:after:from-black/30 dark:after:to-black/10",
      outline: "shadow-md/5 bg-background before:inset-0 before:border after:hidden",
      flat: "shadow-md/5 before:inset-0 after:hidden",
      text: "shadow-none bg-transparent before:hidden after:hidden",
    },
    variant: {
      filled: {
        primary: "bg-primary text-primary-foreground after:from-primary/40",
        secondary: "bg-secondary text-secondary-foreground after:from-secondary/40",
        success: "bg-success text-success-foreground after:from-success/40",
        danger: "bg-danger text-danger-foreground after:from-danger/40",
        pending: "bg-pending text-pending-foreground after:from-pending/40",
        warning: "bg-warning text-warning-foreground after:from-warning/40",
        ghost: "bg-transparent text-foreground after:from-transparent",
      },
      outline: {
        primary: "text-primary before:bg-primary/10 before:border-primary/40 dark:before:bg-primary/15 dark:before:border-primary/20",
        secondary: "text-secondary before:bg-secondary/10 before:border-secondary/40 dark:before:bg-secondary/15 dark:before:border-secondary/20",
        success: "text-success before:bg-success/10 before:border-success/40 dark:before:bg-success/15 dark:before:border-success/20",
        danger: "text-danger before:bg-danger/10 before:border-danger/40 dark:before:bg-danger/15 dark:before:border-danger/20",
        pending: "text-pending before:bg-pending/10 before:border-pending/40 dark:before:bg-pending/15 dark:before:border-pending/20",
        warning: "text-warning before:bg-warning/10 before:border-warning/40 dark:before:bg-warning/15 dark:before:border-warning/20",
        ghost: "text-foreground before:bg-foreground/10 before:border-foreground/40 dark:before:bg-foreground/15 dark:before:border-foreground/20",
      },
      flat: {
        primary: "bg-primary text-primary-foreground dark:before:bg-black/60",
        secondary: "bg-secondary text-secondary-foreground dark:before:bg-black/60",
        success: "bg-success text-success-foreground dark:before:bg-black/60",
        danger: "bg-danger text-danger-foreground dark:before:bg-black/60",
        pending: "bg-pending text-pending-foreground dark:before:bg-black/60",
        warning: "bg-warning text-warning-foreground dark:before:bg-black/60",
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
  } as const;
  // @end

  type Props = HTMLAttributes<HTMLSpanElement> & { variant?: keyof typeof classes.variant.filled; look?: keyof typeof classes.look };
  let { variant = "primary", look = "filled", class: className = "", children, ...rest }: Props = $props();
</script>

<!-- <Badge variant="success">Paid</Badge> -->
<span data-midone="badge" class={cn(classes.base, classes.look[look], classes.variant[look][variant], className)} {...rest}>{@render children?.()}</span>
