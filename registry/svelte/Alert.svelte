<script lang="ts">
  import type { Snippet } from "svelte";
  import { cn } from "./cn";

  // @midone-classes alert (written by npm run sync from spec/alert.js: change them there)
  const classes = {
    base: "relative isolate flex flex-col gap-1 rounded-xl px-5 py-4 has-[>[data-part=icon]]:ps-14 has-[>[data-part=close]]:pe-14 before:absolute before:-z-1 before:rounded-[inherit] after:absolute after:-z-1",
    look: {
      filled: "shadow-md/5 dark:outline-2 dark:outline-black/30 before:inset-0 before:bg-linear-to-b before:from-white/40 before:to-white/5 after:inset-[2px] after:bg-linear-to-b after:to-white/8 after:rounded-[calc(0.75rem-2px)] dark:before:from-black/50 dark:before:to-black/70 dark:after:from-black/30 dark:after:to-black/10",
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
    icon: "absolute start-5 top-4 flex [&>svg]:size-5",
    title: "font-medium",
    description: "opacity-85",
    close: "absolute end-3 top-3 flex size-7 cursor-pointer items-center justify-center rounded-lg opacity-70 outline-none hover:bg-current/10 hover:opacity-100 focus-visible:ring-3 focus-visible:ring-current/20 [&>svg]:size-4",
  } as const;
  // @end

  type Props = {
    title?: string;
    variant?: keyof typeof classes.variant.filled;
    look?: keyof typeof classes.look;
    closable?: boolean;
    onClose?: () => void;
    icon?: Snippet;
    children?: Snippet;
    class?: string;
  };
  let { title, variant = "primary", look = "filled", closable, onClose, icon, children, class: className = "" }: Props = $props();
  let open = $state(true);
</script>

<!-- <Alert variant="success" title="Store is live" closable>Buyers can order from now on.</Alert> -->
{#if open}
  <div role="alert" data-midone="alert" class={cn(classes.base, classes.look[look], classes.variant[look][variant], className)}>
    {#if icon}<span data-part="icon" class={classes.icon}>{@render icon()}</span>{/if}
    {#if title}<div data-part="title" class={classes.title}>{title}</div>{/if}
    {#if children}<div data-part="description" class={classes.description}>{@render children()}</div>{/if}
    {#if closable}
      <button type="button" data-part="close" aria-label="Close" class={classes.close} onclick={() => { open = false; onClose?.(); }}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
      </button>
    {/if}
  </div>
{/if}
