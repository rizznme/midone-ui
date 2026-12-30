<script lang="ts">
  import * as zag from "@zag-js/carousel";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes carousel (written by npm run sync from spec/carousel.js: change them there)
  const classes = {
    root: "relative flex w-full flex-col gap-3",
    itemGroup: "overflow-hidden rounded-box",
    item: "relative overflow-hidden rounded-box [&>img]:size-full [&>img]:object-cover",
    control: "flex items-center justify-between gap-3",
    prev: "flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card shadow-control outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50 [&>svg]:size-4 rtl:[&>svg]:-scale-x-100",
    next: "flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card shadow-control outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50 [&>svg]:size-4 rtl:[&>svg]:-scale-x-100",
    indicatorGroup: "flex items-center gap-1.5",
    indicator: "h-1.5 w-4 cursor-pointer rounded-full bg-input transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring data-current:w-8 data-current:bg-primary",
  } as const;
  // @end

  type Props = { count: number; slide: Snippet<[number]>; slidesPerPage?: number; spacing?: string; loop?: boolean; autoplay?: boolean; onPageChange?: (page: number) => void; class?: string };
  let { count, slide, slidesPerPage = 1, spacing = "16px", loop, autoplay, onPageChange, class: className = "" }: Props = $props();

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({ id, dir: $dir, slideCount: count, slidesPerPage, spacing, loop, autoplay, onPageChange: (d: { page: number }) => onPageChange?.(d.page) }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!-- <Carousel count={photos.length} loop>{#snippet slide(index)}<img src={photos[index].src} alt="" />{/snippet}</Carousel> -->
<div {...api.getRootProps()} data-midone="carousel" class={cn(classes.root, className)}>
  <div {...api.getItemGroupProps()} class={classes.itemGroup}>
    {#each Array.from({ length: count }, (_, i) => i) as index (index)}
      <div {...api.getItemProps({ index })} class={classes.item}>{@render slide(index)}</div>
    {/each}
  </div>
  <div {...api.getControlProps()} class={classes.control}>
    <button {...api.getPrevTriggerProps()} class={classes.prev}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6" /></svg>
    </button>
    <div {...api.getIndicatorGroupProps()} class={classes.indicatorGroup}>
      {#each api.pageSnapPoints as _, index (index)}<button {...api.getIndicatorProps({ index })} class={classes.indicator}></button>{/each}
    </div>
    <button {...api.getNextTriggerProps()} class={classes.next}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg>
    </button>
  </div>
</div>
