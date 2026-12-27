<script setup lang="ts">
import { computed, normalizeClass, type HTMLAttributes } from "vue";
import { cn } from "./cn";

// @midone-classes button (written by npm run sync from spec/button.js: change them there)
const classes = {
  base: "relative isolate inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-control font-medium cursor-pointer transition-[color,background-color,border-color,box-shadow,scale] duration-150 ease-out active:scale-[0.97] active:duration-75 outline-none focus-visible:ring-3 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:stroke-2 before:absolute before:-z-1 before:rounded-[inherit]",
  size: {
    sm: "h-8 px-2.5 text-xs",
    md: "h-9 px-3.5 text-sm",
    lg: "h-10 px-4.5 text-base",
    xl: "h-12 px-5.5 text-lg",
  },
  look: {
    filled: "shadow-raised before:inset-0 before:bg-linear-to-b active:translate-y-px active:shadow-pressed active:before:opacity-0",
    outline: "shadow-control bg-card before:inset-0 before:border",
    flat: "shadow-none before:inset-0",
    text: "shadow-none bg-transparent before:hidden hover:bg-accent",
  },
  variant: {
    filled: {
      primary: "bg-primary text-primary-foreground before:from-white/8 before:to-white/8 hover:before:from-white/14 hover:before:to-white/14 dark:before:from-white/12 dark:before:to-transparent dark:hover:before:from-white/20 dark:hover:before:to-transparent",
      secondary: "bg-secondary text-secondary-foreground before:from-white/8 before:to-white/8 hover:before:from-white/14 hover:before:to-white/14 dark:before:from-white/12 dark:before:to-transparent dark:hover:before:from-white/20 dark:hover:before:to-transparent",
      success: "bg-success text-success-foreground before:from-white/8 before:to-white/8 hover:before:from-white/14 hover:before:to-white/14 dark:before:from-white/12 dark:before:to-transparent dark:hover:before:from-white/20 dark:hover:before:to-transparent",
      danger: "bg-danger text-danger-foreground before:from-white/8 before:to-white/8 hover:before:from-white/14 hover:before:to-white/14 dark:before:from-white/12 dark:before:to-transparent dark:hover:before:from-white/20 dark:hover:before:to-transparent",
      pending: "bg-pending text-pending-foreground before:from-white/8 before:to-white/8 hover:before:from-white/14 hover:before:to-white/14 dark:before:from-white/12 dark:before:to-transparent dark:hover:before:from-white/20 dark:hover:before:to-transparent",
      warning: "bg-warning text-warning-foreground before:from-white/8 before:to-white/8 hover:before:from-white/14 hover:before:to-white/14 dark:before:from-white/12 dark:before:to-transparent dark:hover:before:from-white/20 dark:hover:before:to-transparent",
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
} as const;
// @end

const props = withDefaults(
  defineProps<{
    variant?: keyof typeof classes.variant.filled;
    look?: keyof typeof classes.look;
    size?: keyof typeof classes.size;
    type?: "button" | "submit" | "reset";
    /** A string, or what a trigger's props carry (v-bind="props" from a Menu, Dialog or Sheet). */
    class?: HTMLAttributes["class"];
  }>(),
  { variant: "primary", look: "filled", size: "md", type: "button" },
);

const className = computed(() =>
  cn(classes.base, classes.size[props.size], classes.look[props.look], classes.variant[props.look][props.variant], normalizeClass(props.class)),
);
</script>

<!--
  <Button>Save</Button>
  <Button variant="danger" look="outline" size="sm">Delete</Button>
-->
<template>
  <button :type="type" data-midone="button" :class="className"><slot /></button>
</template>
