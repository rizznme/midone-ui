<script lang="ts">
  import { untrack } from "svelte";
  import { cn } from "./cn";
  import { createElasticSlider, type ElasticSliderHandle } from "./elastic-slider-core";

  // @midone-classes elastic-slider (written by npm run sync from spec/elastic-slider.js: change them there)
  const classes = {
    root: "flex w-full flex-col gap-3 select-none data-disabled:pointer-events-none data-disabled:opacity-50",
    head: "flex items-center justify-between text-xs",
    label: "font-medium",
    value: "text-muted-foreground tabular-nums transition-opacity duration-150 data-hidden:opacity-0",
    control: "relative flex h-6 touch-none items-center",
    track: "relative h-1.5 w-full rounded-full bg-muted",
    range: "absolute inset-y-0 start-0 rounded-full bg-primary",
    thumb: "absolute top-1/2 size-4 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 cursor-grab rounded-full border-2 border-primary bg-card shadow-control outline-none transition-[scale,box-shadow] duration-150 ease-out hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring data-dragging:scale-125 data-dragging:cursor-grabbing",
    tag: "pointer-events-none absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 origin-bottom rounded-item bg-foreground px-2 py-0.5 text-xs font-medium whitespace-nowrap text-background tabular-nums opacity-0 transition-opacity duration-150 data-shown:opacity-100",
  } as const;
  // @end

  /** Only what is set, so a prop left out keeps the engine's own. */
  const set = <T extends object>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;

  type Props = { label: string; value?: number; min?: number; max?: number; step?: number; suffix?: string; name?: string; disabled?: boolean; onValueChange?: (value: number) => void; class?: string };
  let { label, value = $bindable(), min = 0, max = 100, step = 1, suffix, name, disabled, onValueChange, class: className = "" }: Props = $props();
  let el: HTMLDivElement;
  let flow: ElasticSliderHandle | null = null;
  const options = () => set({ label, value, min, max, step, suffix, name, disabled });

  $effect(() => {
    flow = createElasticSlider(el, classes, { ...untrack(options), onValueChange: (v: number) => { value = v; onValueChange?.(v); } } as Parameters<typeof createElasticSlider>[2]);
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

<!-- <ElasticSlider bind:value={volume} label="Volume" suffix="%" /> -->
<!-- Its content is the engine's (registry/core/elastic-slider.ts), never Svelte's. -->
<div bind:this={el} data-midone="elastic-slider" class={cn(classes.root, className)}></div>
