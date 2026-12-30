<script lang="ts">
  import { untrack } from "svelte";
  import { cn } from "./cn";
  import { createRangeHistogram, type RangeHistogramHandle } from "./range-histogram-core";

  // @midone-classes range-histogram (written by npm run sync from spec/range-histogram.js: change them there)
  const classes = {
    root: "flex w-full flex-col gap-3 select-none",
    head: "flex items-center justify-between text-xs",
    label: "font-medium",
    value: "text-muted-foreground tabular-nums",
    bars: "flex h-16 items-end gap-px",
    bar: "min-h-px flex-1 origin-bottom rounded-t-[2px] bg-muted transition-colors duration-200 data-in:bg-primary",
    control: "relative -mt-1 flex h-6 touch-none items-center",
    track: "relative h-1 w-full rounded-full bg-muted",
    range: "absolute inset-y-0 rounded-full bg-primary",
    thumb: "absolute top-1/2 size-4 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 cursor-grab rounded-full border-2 border-primary bg-card shadow-control outline-none transition-[scale] duration-150 ease-out hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring data-dragging:scale-125 data-dragging:cursor-grabbing",
  } as const;
  // @end

  /** Only what is set, so a prop left out keeps the engine's own. */
  const set = <T extends object>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;

  type Props = { label: string; bars: number[]; value?: [number, number]; min?: number; max?: number; step?: number; prefix?: string; onValueChange?: (value: [number, number]) => void; class?: string };
  let { label, bars, value = $bindable(), min = 0, max = 100, step = 1, prefix, onValueChange, class: className = "" }: Props = $props();
  let el: HTMLDivElement;
  let flow: RangeHistogramHandle | null = null;
  const options = () => set({ label, bars, value, min, max, step, prefix });

  $effect(() => {
    flow = createRangeHistogram(el, classes, { ...untrack(options), onValueChange: (v: [number, number]) => { value = v; onValueChange?.(v); } } as Parameters<typeof createRangeHistogram>[2]);
    return () => {
      flow?.destroy();
      flow = null;
    };
  });
  // By what they say, not by identity: an inline object or array is new each render.
  const key = $derived(JSON.stringify(options()));
  $effect(() => {
    void key;
    untrack(() => flow?.update(options()));
  });
</script>

<!-- <RangeHistogram bind:value={range} label="Nightly rate" bars={counts} min={0} max={300} step={5} prefix="$" /> -->
<!-- Its content is the engine's (registry/core/range-histogram.ts), never Svelte's. -->
<div bind:this={el} data-midone="range-histogram" class={cn(classes.root, className)}></div>
