<script lang="ts">
  import type { HTMLButtonAttributes } from "svelte/elements";
  import * as zag from "@zag-js/dialog";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import { cn } from "./cn";
  import ScrollArea from "./ScrollArea.svelte";

  import { dir } from "./dir";
  // @midone-classes sheet (written by npm run sync from spec/sheet.js: change them there)
  const classes = {
    layer: "contents",
    backdrop: "fixed inset-0 z-70 bg-overlay backdrop-blur-xs transition-[opacity,display] duration-200 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-150",
    positioner: {
      right: "fixed inset-0 z-70 flex justify-end p-3 transition-[display] transition-discrete duration-300",
      left: "fixed inset-0 z-70 flex justify-start p-3 transition-[display] transition-discrete duration-300",
      top: "fixed inset-0 z-70 flex flex-col justify-start p-3 transition-[display] transition-discrete duration-300",
      bottom: "fixed inset-0 z-70 flex flex-col justify-end p-3 transition-[display] transition-discrete duration-300",
    },
    content: "relative flex flex-col rounded-box border border-border bg-popover text-foreground px-6 pt-6 pb-7 shadow-popup outline-none transition-[opacity,translate,display] duration-300 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-200",
    side: {
      right: "h-full w-3/4 max-w-sm starting:translate-x-[calc(100%+0.75rem)] data-[state=closed]:translate-x-[calc(100%+0.75rem)]",
      left: "h-full w-3/4 max-w-sm starting:-translate-x-[calc(100%+0.75rem)] data-[state=closed]:-translate-x-[calc(100%+0.75rem)]",
      top: "w-full starting:-translate-y-[calc(100%+0.75rem)] data-[state=closed]:-translate-y-[calc(100%+0.75rem)]",
      bottom: "w-full starting:translate-y-[calc(100%+0.75rem)] data-[state=closed]:translate-y-[calc(100%+0.75rem)]",
    },
    title: "pe-10 text-lg font-medium",
    description: "mt-1.5 text-muted-foreground",
    body: "-mx-[var(--sheet-gutter,1.5rem)] mt-5 min-h-0 flex-1",
    bodyInner: "px-[var(--sheet-gutter,1.5rem)] py-1",
    footer: "mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4",
    close: "absolute top-5 end-5 flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
  } as const;
  // @end

  type Props = {
    title: string;
    description?: string;
    side?: keyof typeof classes.side;
    trigger?: Snippet<[HTMLButtonAttributes]>;
    children?: Snippet<[() => void]>;
    /** The actions, held at the bottom of the panel while the body scrolls. */
    footer?: Snippet<[() => void]>;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** It goes to the end of <body> (true), or stays where it is written. */
    portal?: boolean;
    class?: string;
  };
  let { title, description, side = "right", trigger, children, footer, open = $bindable(), defaultOpen, onOpenChange, portal = true, class: className = "" }: Props = $props();
  // A blurred or transformed parent would hold the fixed backdrop inside itself, so it goes
  // to the end of <body>. Svelte has no portal: the layer's children move, and go with it.
  const toBody = (node: HTMLElement) => {
    if (!portal) return;
    const layer = document.createElement("div");
    layer.className = node.className;
    layer.append(...node.childNodes);
    document.body.append(layer);
    moved = layer;
    return () => layer.remove();
  };
  let moved = $state<HTMLElement | null>(null);

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({ id, dir: $dir, open, defaultOpen, onOpenChange: (d: { open: boolean }) => { open = d.open; onOpenChange?.(d.open); } }));
  const api = $derived(zag.connect(service, normalizeProps));
  // Overlays share one z-index, so the one opened last must come last: a dialog opened
  // from a sheet goes over it, whichever was mounted first.
  $effect(() => {
    if (api.open && moved) document.body.append(moved);
  });
</script>

<!-- <Sheet title="Filters" side="right">{#snippet trigger(props)}<Button {...props}>Filters</Button>{/snippet}</Sheet> -->
{@render trigger?.(api.getTriggerProps())}
<div class={classes.layer} {@attach toBody}>
<div {...api.getBackdropProps()} class={classes.backdrop}></div>
<div {...api.getPositionerProps()} class={classes.positioner[side]}>
  <div {...api.getContentProps()} data-midone="sheet" class={cn(classes.content, classes.side[side], className)}>
    <h2 {...api.getTitleProps()} class={classes.title}>{title}</h2>
    {#if description}<p {...api.getDescriptionProps()} class={classes.description}>{description}</p>{/if}
    {#if children}<ScrollArea fade class={classes.body}><div class={classes.bodyInner}>{@render children(() => api.setOpen(false))}</div></ScrollArea>{/if}
    {#if footer}<div class={classes.footer}>{@render footer(() => api.setOpen(false))}</div>{/if}
    <button {...api.getCloseTriggerProps()} aria-label="Close" class={classes.close}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
    </button>
  </div>
</div>
</div>
