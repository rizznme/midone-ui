<script lang="ts">
  import * as zag from "@zag-js/scroll-area";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes scroll-area (written by npm run sync from spec/scroll-area.js: change them there)
  const classes = {
    root: "relative overflow-hidden",
    viewport: "peer size-full outline-none [scrollbar-width:none] focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset [&::-webkit-scrollbar]:hidden",
    content: "",
    scrollbar: "pointer-events-none relative z-20 m-1 flex rounded-full bg-accent opacity-0 transition-opacity duration-150 data-hover:pointer-events-auto data-hover:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0 data-[orientation=horizontal]:h-1.5 data-[orientation=vertical]:w-1.5 data-[orientation=horizontal]:[&:not([data-overflow-x])]:hidden data-[orientation=vertical]:[&:not([data-overflow-y])]:hidden",
    thumb: "rounded-[inherit] bg-muted-foreground/40 data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
    corner: "bg-transparent",
    fadeTop: "pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-linear-to-b from-[var(--scroll-fade,var(--color-popover))] to-transparent opacity-0 transition-opacity duration-150 peer-[[data-overflow-y]:not([data-at-top])]:opacity-100",
    fadeBottom: "pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-linear-to-t from-[var(--scroll-fade,var(--color-popover))] to-transparent opacity-0 transition-opacity duration-150 peer-[[data-overflow-y]:not([data-at-bottom])]:opacity-100",
  } as const;
  // @end

  // viewport (bind:viewport) is the element that scrolls; onscroll hears it scroll.
  let { children, class: className = "", style, onscroll, fade = false, viewport = $bindable() }: { children: Snippet; class?: string; style?: string; onscroll?: (event: Event) => void; fade?: boolean; viewport?: HTMLElement } = $props();
  const id = $props.id();
  const service = useMachine(zag.machine, () => ({ id, dir: $dir }));
  const api = $derived(zag.connect(service, normalizeProps));
  // Zag moves the thumb from the viewport's own scroll handler: ours runs after it, never in its place.
  const viewportProps = $derived(api.getViewportProps());
  // Keyboard scrolling: with nothing focusable inside (a long text), the viewport itself takes focus,
  // so arrows and Page Down reach it. With a link or a field inside it stays out of the tab order:
  // focus inside scrolls it already, and a dialog's first focus lands on its first field.
  const FOCUSABLE = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1']), [contenteditable='true']";
  let keyboard = $state(false);
  $effect(() => {
    const el = viewport;
    if (!el) return;
    const check = () => (keyboard = !el.querySelector(FOCUSABLE));
    check();
    const watch = new MutationObserver(check);
    watch.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ["disabled", "tabindex", "href", "contenteditable"] });
    return () => watch.disconnect();
  });
</script>

<!-- <ScrollArea class="h-72">...</ScrollArea>; fade: the edges fade where content runs on -->
<div {...api.getRootProps()} data-midone="scroll-area" class={cn(classes.root, className)} {style}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (a scroll region with nothing focusable inside must take focus: WCAG 2.1.1) -->
  <div {...viewportProps} tabindex={keyboard ? 0 : undefined} bind:this={viewport} class={classes.viewport} onscroll={(event) => { (viewportProps.onscroll as ((e: Event) => void) | undefined)?.(event); onscroll?.(event); }}>
    <div {...api.getContentProps()} class={classes.content}>{@render children()}</div>
  </div>
  {#if fade}<div data-midone-part="fade" class={classes.fadeTop}></div><div data-midone-part="fade" class={classes.fadeBottom}></div>{/if}
  <div {...api.getScrollbarProps({ orientation: "vertical" })} class={classes.scrollbar}><div {...api.getThumbProps({ orientation: "vertical" })} class={classes.thumb}></div></div>
  <div {...api.getScrollbarProps({ orientation: "horizontal" })} class={classes.scrollbar}><div {...api.getThumbProps({ orientation: "horizontal" })} class={classes.thumb}></div></div>
  <div {...api.getCornerProps()} class={classes.corner}></div>
</div>
