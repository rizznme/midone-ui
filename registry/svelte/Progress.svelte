<script lang="ts">
  import { cn } from "./cn";

  // @midone-classes progress (written by npm run sync from spec/progress.js: change them there)
  const classes = {
    root: "flex w-full flex-col gap-2",
    head: "flex items-center justify-between text-xs",
    label: "font-medium",
    value: "text-muted-foreground tabular-nums",
    track: "h-1.5 w-full overflow-hidden rounded-full bg-foreground/10",
    range: "h-full rounded-full bg-primary/70 transition-all duration-500 ease-out",
    circle: {
      root: "relative inline-flex shrink-0 items-center justify-center",
      size: {
        sm: "size-10 [&>span]:text-[0.625rem]",
        md: "size-14",
        lg: "size-20",
      },
      svg: "absolute inset-0 size-full -rotate-90",
      track: "stroke-foreground/10",
      range: "stroke-primary/70 transition-all duration-500 ease-out [stroke-linecap:round]",
      value: "text-xs font-medium tabular-nums",
    },
  } as const;
  // @end

  type Props = { value: number; max?: number; label?: string; "aria-label"?: string; showValue?: boolean; class?: string };
  let { value, max = 100, label, "aria-label": ariaLabel, showValue = true, class: className = "" }: Props = $props();
  const p = $derived(Math.round(Math.min(100, Math.max(0, (value / max) * 100))));
</script>

<!-- <Progress value={64} label="Upload" /> -->
<div data-midone="progress" role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={ariaLabel ?? label} class={cn(classes.root, className)}>
  {#if label || showValue}
    <div class={classes.head}>
      <span class={classes.label}>{label}</span>
      {#if showValue}<span class={classes.value}>{p}%</span>{/if}
    </div>
  {/if}
  <div class={classes.track}><div class={classes.range} style:width="{p}%"></div></div>
</div>
