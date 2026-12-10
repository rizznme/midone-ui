<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import { cn } from "./cn";

  // @midone-classes badge (written by npm run sync from spec/badge.js: change them there)
  const classes = {
    base: "relative isolate inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-item px-2 py-0.5 text-xs font-medium [&_svg]:size-3.5 [&_svg]:shrink-0 before:absolute before:-z-1 before:rounded-[inherit]",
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
  } as const;
  // @end

  type Props = Omit<HTMLAttributes<HTMLSpanElement>, "class"> & { class?: string; variant?: keyof typeof classes.variant.filled; look?: keyof typeof classes.look };
  let { variant = "primary", look = "filled", class: className = "", children, ...rest }: Props = $props();
</script>

<!-- <Badge variant="success">Paid</Badge> -->
<span data-midone="badge" class={cn(classes.base, classes.look[look], classes.variant[look][variant], className)} {...rest}>{@render children?.()}</span>
