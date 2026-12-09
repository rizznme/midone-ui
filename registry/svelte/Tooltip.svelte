<script lang="ts">
  import * as zag from "@zag-js/tooltip";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import { cn } from "./cn";

  // @midone-classes popover (written by npm run sync from spec/popover.js: change them there)
  const classes = {
    popover: {
      positioner: "z-50",
      content: "w-72 rounded-2xl border border-foreground/10 bg-background p-4 shadow-xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
      arrow: "[--arrow-size:10px] [--arrow-background:var(--color-background)]",
      tip: "border-s border-t border-foreground/10",
      title: "text-base font-medium",
      description: "mt-1 opacity-80",
      body: "mt-3",
    },
    tooltip: {
      positioner: "z-50",
      content: "max-w-xs rounded-xl border border-foreground/10 bg-background px-3 py-1.5 text-xs shadow-md/5 data-[state=open]:animate-in data-[state=open]:fade-in-0",
      arrow: "[--arrow-size:10px] [--arrow-background:var(--color-background)]",
      tip: "border-s border-t border-foreground/10",
    },
  } as const;
  // @end

  type Props = { trigger: Snippet<[Record<string, unknown>]>; content: string; placement?: "top" | "bottom" | "left" | "right"; openDelay?: number; class?: string };
  let { trigger, content, placement = "top", openDelay = 300, class: className = "" }: Props = $props();

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({ id, openDelay, closeDelay: 100, positioning: { placement } }));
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
