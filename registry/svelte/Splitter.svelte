<script lang="ts">
  import * as zag from "@zag-js/splitter";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import { cn } from "./cn";
  import { dir } from "./dir";

  // @midone-classes splitter (written by npm run sync from spec/splitter.js: change them there)
  const classes = {
    root: "flex size-full min-h-0 min-w-0 data-[orientation=vertical]:flex-col",
    panel: "relative min-h-0 min-w-0 overflow-hidden",
    handle: "group/handle relative z-10 flex shrink-0 items-center justify-center bg-border outline-none data-[orientation=horizontal]:w-px data-[orientation=horizontal]:cursor-col-resize data-[orientation=vertical]:h-px data-[orientation=vertical]:cursor-row-resize after:absolute data-[orientation=horizontal]:after:inset-y-0 data-[orientation=horizontal]:after:-inset-x-1.5 data-[orientation=vertical]:after:inset-x-0 data-[orientation=vertical]:after:-inset-y-1.5 data-dragging:bg-primary focus-visible:bg-primary",
    grip: "flex h-5 w-3 items-center justify-center rounded-item border border-border bg-card text-muted-foreground shadow-control group-data-[orientation=vertical]/handle:rotate-90 [&>svg]:size-2.5",
  } as const;
  // @end

  /** size, minSize, maxSize: a number is a percent, or "240px" / "16rem". The panels without a size share what is left. */
  type SplitterPanel = { id: string; content: Snippet; size?: number | string; minSize?: number | string; maxSize?: number | string; class?: string };
  type Props = { panels: SplitterPanel[]; orientation?: "horizontal" | "vertical"; grip?: boolean; onResize?: (sizes: number[]) => void; class?: string };
  let { panels, orientation = "horizontal", grip = false, onResize, class: className = "" }: Props = $props();
  const id = $props.id();
  const service = useMachine(zag.machine, () => {
    // Each panel's starting size: given, or an even share of what the given ones leave.
    const given = panels.reduce((left, p) => (typeof p.size === "number" ? left - p.size : left), 100);
    const rest = panels.filter((p) => p.size === undefined).length;
    return {
      id,
      dir: $dir,
      orientation,
      panels: panels.map(({ id, minSize, maxSize }) => ({ id, minSize, maxSize })),
      defaultSize: panels.map((p) => p.size ?? Math.max(given, 0) / Math.max(rest, 1)),
      onResize: (d: { size: number[] }) => onResize?.(d.size),
    };
  });
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!--
  {#snippet list()}...{/snippet}{#snippet detail()}...{/snippet}
  <Splitter grip panels={[{ id: "list", size: 30, minSize: 20, content: list }, { id: "detail", content: detail }]} />
-->
<div {...api.getRootProps()} data-midone="splitter" class={cn(classes.root, className)}>
  {#each panels as panel, i (panel.id)}
    {#if i > 0}
      <div {...api.getResizeTriggerProps({ id: `${panels[i - 1].id}:${panel.id}` })} class={classes.handle}>
        {#if grip}<div class={classes.grip}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="12" r="1" /><circle cx="9" cy="5" r="1" /><circle cx="9" cy="19" r="1" /><circle cx="15" cy="12" r="1" /><circle cx="15" cy="5" r="1" /><circle cx="15" cy="19" r="1" /></svg></div>{/if}
      </div>
    {/if}
    <div {...api.getPanelProps({ id: panel.id })} class={cn(classes.panel, panel.class)}>{@render panel.content()}</div>
  {/each}
</div>
