<script lang="ts">
  import type { HTMLButtonAttributes } from "svelte/elements";
  import * as zag from "@zag-js/dialog";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import { cn } from "./cn";
  import ScrollArea from "./ScrollArea.svelte";

  import { dir } from "./dir";
  // @midone-classes dialog (written by npm run sync from spec/dialog.js: change them there)
  const classes = {
    layer: "contents",
    backdrop: "fixed inset-0 z-70 bg-overlay backdrop-blur-xs transition-[opacity,display] duration-200 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-150",
    positioner: "fixed inset-0 z-70 flex items-center justify-center p-4 transition-[display] transition-discrete duration-200",
    content: "relative w-full max-w-lg px-6 pt-6 pb-7 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-200 starting:translate-y-2 data-[state=closed]:translate-y-1 data-[state=closed]:duration-150",
    title: "pe-10 text-base font-medium",
    description: "mt-1.5 text-muted-foreground",
    body: "-mx-6 mt-5 [&>[data-part=viewport]]:max-h-[calc(100dvh-12rem)]",
    bodyInner: "px-6 py-1",
    close: "absolute top-5 end-5 flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
  } as const;
  // @end

  type Props = {
    title: string;
    description?: string;
    /** The button that opens it: {#snippet trigger(props)}<Button {...props}>Delete</Button>{/snippet} */
    trigger?: Snippet<[HTMLButtonAttributes]>;
    /** What it holds, given `close`: {#snippet children(close)}...{/snippet} */
    children?: Snippet<[() => void]>;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** It goes to the end of <body> (true), or stays where it is written. */
    portal?: boolean;
    class?: string;
  };
  let { title, description, trigger, children, open = $bindable(), defaultOpen, onOpenChange, portal = true, class: className = "" }: Props = $props();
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
  const service = useMachine(zag.machine, () => ({
    id, dir: $dir,
    open,
    defaultOpen,
    onOpenChange: (details: { open: boolean }) => {
      open = details.open;
      onOpenChange?.(details.open);
    },
  }));
  const api = $derived(zag.connect(service, normalizeProps));
  const close = () => api.setOpen(false);
  // Overlays share one z-index, so the one opened last must come last: a dialog opened
  // from a sheet goes over it, whichever was mounted first.
  $effect(() => {
    if (api.open && moved) document.body.append(moved);
  });
</script>

<!--
  <Dialog title="Delete this file?">
    {#snippet trigger(props)}<Button {...props}>Delete</Button>{/snippet}
    {#snippet children(close)}<Button onclick={close}>Cancel</Button>{/snippet}
  </Dialog>
-->
{@render trigger?.(api.getTriggerProps())}
<div class={classes.layer} {@attach toBody}>
<div {...api.getBackdropProps()} class={classes.backdrop}></div>
<div {...api.getPositionerProps()} class={classes.positioner}>
  <div {...api.getContentProps()} data-midone="dialog" class={cn(classes.content, className)}>
    <h2 {...api.getTitleProps()} class={classes.title}>{title}</h2>
    {#if description}<p {...api.getDescriptionProps()} class={classes.description}>{description}</p>{/if}
    {#if children}<ScrollArea fade class={classes.body}><div class={classes.bodyInner}>{@render children(close)}</div></ScrollArea>{/if}
    <button {...api.getCloseTriggerProps()} aria-label="Close" class={classes.close}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
    </button>
  </div>
</div>
</div>
