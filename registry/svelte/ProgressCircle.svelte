<script lang="ts">
  import { cn } from "./cn";

  // @midone-classes progress (written by npm run sync from spec/progress.js: change them there)
  const classes = {
    root: "flex w-full flex-col gap-2",
    head: "flex items-center justify-between text-xs",
    label: "font-medium",
    value: "text-muted-foreground tabular-nums",
    track: "h-2 w-full overflow-hidden rounded-full bg-muted",
    range: "h-full rounded-full border border-primary/90 bg-primary/40 transition-all duration-500",
    circle: {
      root: "relative inline-flex shrink-0 items-center justify-center",
      size: {
        sm: "size-10 [&>span]:text-[0.625rem]",
        md: "size-14",
        lg: "size-20",
      },
      svg: "absolute inset-0 size-full -rotate-90",
      track: "stroke-muted",
      edge: "stroke-primary/90 transition-all duration-500 [stroke-linecap:round]",
      range: "stroke-[color-mix(in_oklab,var(--color-primary)_40%,var(--color-card))] transition-all duration-500 [stroke-linecap:round]",
      value: "text-xs font-medium tabular-nums",
    },
  } as const;
  // @end

  type Props = { value: number; max?: number; label?: string; showValue?: boolean; size?: keyof typeof classes.circle.size; class?: string };
  let { value, max = 100, label, showValue = true, size = "md", class: className = "" }: Props = $props();
  const p = $derived(Math.round(Math.min(100, Math.max(0, (value / max) * 100))));
</script>

<!-- <ProgressCircle value={64} size="lg" /> -->
<div data-midone="progress-circle" role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={label} class={cn(classes.circle.root, classes.circle.size[size], className)}>
  <svg viewBox="0 0 36 36" class={classes.circle.svg}>
    <circle cx="18" cy="18" r="15.915" fill="none" stroke-width="3" class={classes.circle.track} />
    <circle cx="18" cy="18" r="15.915" fill="none" stroke-width="3" stroke-dasharray="100" stroke-dashoffset={100 - p} class={classes.circle.edge} />
    <circle cx="18" cy="18" r="15.915" fill="none" stroke-width="2" stroke-dasharray="100" stroke-dashoffset={100 - p} class={classes.circle.range} />
  </svg>
  {#if showValue}<span class={classes.circle.value}>{p}%</span>{/if}
</div>
