<script lang="ts">
  import type { HTMLButtonAttributes } from "svelte/elements";
  import * as zag from "@zag-js/tooltip";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes popover (written by npm run sync from spec/popover.js: change them there)
  const classes = {
    popover: {
      positioner: "z-50",
      content: "w-72 p-4 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
      arrow: "[--arrow-size:10px] [--arrow-background:var(--color-popover)]",
      tip: "border-s border-t border-border",
      title: "text-base font-medium",
      description: "mt-1 text-muted-foreground",
      body: "mt-3",
    },
    tooltip: {
      positioner: "z-50",
      content: "max-w-xs rounded-control border border-border bg-popover text-foreground px-3 py-1.5 text-xs shadow-popup origin-(--transform-origin) transition-[opacity,scale,display] duration-100 ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:opacity-0",
      arrow: "[--arrow-size:10px] [--arrow-background:var(--color-popover)]",
      tip: "border-s border-t border-border",
    },
  } as const;
  // @end

  type Props = { trigger: Snippet<[HTMLButtonAttributes]>; content: string; placement?: "top" | "bottom" | "left" | "right"; openDelay?: number; class?: string };
  let { trigger, content, placement = "top", openDelay = 300, class: className = "" }: Props = $props();

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({ id, dir: $dir, openDelay, closeDelay: 100, positioning: { placement, strategy: "fixed" as const } }));
  const api = $derived(zag.connect(service, normalizeProps));
  const c = classes.tooltip;
</script>

<!-- <Tooltip content="Saves without closing">{#snippet trigger(props)}<Button {...props}>Save</Button>{/snippet}</Tooltip> -->
{@render trigger(api.getTriggerProps())}
<div {...api.getPositionerProps()} class={c.positioner}>
  <div {...api.getContentProps()} data-midone="tooltip" class={cn(c.content, className)}>
    <div {...api.getArrowProps()} class={c.arrow}><div {...api.getArrowTipProps()} class={c.tip}></div></div>
    {content}
  </div>
</div>
