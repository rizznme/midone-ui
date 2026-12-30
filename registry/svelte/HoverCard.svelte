<script lang="ts">
  import * as zag from "@zag-js/hover-card";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes hover-card (written by npm run sync from spec/hover-card.js: change them there)
  const classes = {
    positioner: "z-50",
    content: "w-72 p-4 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
    arrow: "[--arrow-size:10px] [--arrow-background:var(--color-popover)]",
    tip: "border-s border-t border-border",
  } as const;
  // @end

  type Props = {
    /** What it tells more about: {#snippet trigger(props)}<a {...props} href="/people/amara">Amara</a>{/snippet} */
    trigger: Snippet<[HTMLAttributes<HTMLElement>]>;
    children: Snippet;
    placement?: "top" | "bottom" | "left" | "right";
    openDelay?: number;
    class?: string;
  };
  let { trigger, children, placement = "bottom", openDelay = 500, class: className = "" }: Props = $props();

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({ id, dir: $dir, openDelay, closeDelay: 200, positioning: { placement, strategy: "fixed" as const } }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!-- <HoverCard>{#snippet trigger(props)}<a {...props} href="/people/amara">Amara</a>{/snippet}<PersonSummary id="amara" /></HoverCard> -->
{@render trigger(api.getTriggerProps())}
<div {...api.getPositionerProps()} class={classes.positioner}>
  <div {...api.getContentProps()} data-midone="hover-card" class={cn(classes.content, className)}>
    <div {...api.getArrowProps()} class={classes.arrow}><div {...api.getArrowTipProps()} class={classes.tip}></div></div>
    {@render children()}
  </div>
</div>
