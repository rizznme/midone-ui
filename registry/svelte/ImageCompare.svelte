<script lang="ts">
  import { untrack } from "svelte";
  import { cn } from "./cn";
  import { createImageCompare, type ImageCompareHandle } from "./image-compare-core";

  // @midone-classes image-compare (written by npm run sync from spec/image-compare.js: change them there)
  const classes = {
    root: "relative w-full touch-none overflow-hidden rounded-box bg-muted select-none",
    image: "block h-full w-full object-cover",
    before: "absolute inset-0 h-full w-full object-cover",
    line: "pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-card shadow-control",
    handle: "absolute top-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-card text-foreground shadow-popup outline-none transition-[scale] duration-150 ease-out hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring data-dragging:scale-110",
    tag: "pointer-events-none absolute top-3 rounded-full bg-background/75 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur transition-opacity duration-200",
  } as const;
  // @end

  /** Only what is set, so a prop left out keeps the engine's own. */
  const set = <T extends object>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;

  type Props = { before: { src: string; alt: string }; after: { src: string; alt: string }; value?: number; labels?: [string, string]; onValueChange?: (value: number) => void; class?: string };
  let { before, after, value = $bindable(), labels, onValueChange, class: className = "" }: Props = $props();
  let el: HTMLDivElement;
  let flow: ImageCompareHandle | null = null;
  const options = () => set({ before, after, value, labels });

  $effect(() => {
    flow = createImageCompare(el, classes, { ...untrack(options), onValueChange: (v: number) => { value = v; onValueChange?.(v); } } as Parameters<typeof createImageCompare>[2]);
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

<!-- <ImageCompare class="aspect-[4/3]" before={{ src: before, alt: "The kitchen before" }} after={{ src: after, alt: "The kitchen after" }} /> -->
<!-- Its content is the engine's (registry/core/image-compare.ts), never Svelte's. -->
<div bind:this={el} data-midone="image-compare" class={cn(classes.root, className)}></div>
