<script lang="ts">
  import * as zag from "@zag-js/scroll-area";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import { cn } from "./cn";

  // @midone-classes scroll-area (written by npm run sync from spec/scroll-area.js: change them there)
  const classes = {
    root: "relative overflow-hidden",
    viewport: "size-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
    content: "",
    scrollbar: "pointer-events-none relative m-1 flex rounded-full bg-accent opacity-0 transition-opacity duration-150 data-hover:pointer-events-auto data-hover:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0 data-[orientation=horizontal]:h-1.5 data-[orientation=vertical]:w-1.5 data-[orientation=horizontal]:[&:not([data-overflow-x])]:hidden data-[orientation=vertical]:[&:not([data-overflow-y])]:hidden",
    thumb: "rounded-[inherit] bg-muted-foreground/40 data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
    corner: "bg-transparent",
  } as const;
  // @end

  // viewport (bind:viewport) is the element that scrolls; onscroll hears it scroll.
  let { children, class: className = "", style, onscroll, viewport = $bindable() }: { children: Snippet; class?: string; style?: string; onscroll?: (event: Event) => void; viewport?: HTMLElement } = $props();
  const id = $props.id();
  const service = useMachine(zag.machine, () => ({ id }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!-- <ScrollArea class="h-72">...</ScrollArea> -->
<div {...api.getRootProps()} data-midone="scroll-area" class={cn(classes.root, className)} {style}>
  <div {...api.getViewportProps()} bind:this={viewport} class={classes.viewport} {onscroll}>
    <div {...api.getContentProps()} class={classes.content}>{@render children()}</div>
  </div>
  <div {...api.getScrollbarProps({ orientation: "vertical" })} class={classes.scrollbar}><div {...api.getThumbProps({ orientation: "vertical" })} class={classes.thumb}></div></div>
  <div {...api.getScrollbarProps({ orientation: "horizontal" })} class={classes.scrollbar}><div {...api.getThumbProps({ orientation: "horizontal" })} class={classes.thumb}></div></div>
  <div {...api.getCornerProps()} class={classes.corner}></div>
</div>
