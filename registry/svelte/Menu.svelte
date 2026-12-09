<script lang="ts">
  import type { HTMLButtonAttributes } from "svelte/elements";
  import * as zag from "@zag-js/menu";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import { cn } from "./cn";

  // @midone-classes menu (written by npm run sync from spec/menu.js: change them there)
  const classes = {
    positioner: "z-50",
    content: "min-w-48 p-1.5 rounded-box border border-border bg-popover shadow-popup outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
    item: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
    shortcut: "ms-auto ps-4 text-xs text-muted-foreground",
    separator: "my-1.5 border-border",
  } as const;
  // @end

  type MenuItem = { value: string; label: string; shortcut?: string; disabled?: boolean } | { type: "separator" };
  type Props = {
    items: MenuItem[];
    /** The button that opens it: {#snippet trigger(props)}<Button {...props}>Actions</Button>{/snippet} */
    trigger: Snippet<[HTMLButtonAttributes]>;
    onSelect?: (value: string) => void;
    class?: string;
  };
  let { items, trigger, onSelect, class: className = "" }: Props = $props();

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({ id, onSelect: (details: { value: string }) => onSelect?.(details.value) }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!--
  <Menu items={[{ value: "edit", label: "Edit" }, { type: "separator" }, { value: "delete", label: "Delete" }]} onSelect={run}>
    {#snippet trigger(props)}<Button {...props}>Actions</Button>{/snippet}
  </Menu>
-->
{@render trigger(api.getTriggerProps())}
<div {...api.getPositionerProps()} class={classes.positioner}>
  <div {...api.getContentProps()} data-midone="menu" class={cn(classes.content, className)}>
    {#each items as item, i ("type" in item ? i : item.value)}
      {#if "type" in item}
        <hr {...api.getSeparatorProps()} class={classes.separator} />
      {:else}
        <div {...api.getItemProps({ value: item.value, disabled: item.disabled })} class={classes.item}>
          {item.label}{#if item.shortcut}<span class={classes.shortcut}>{item.shortcut}</span>{/if}
        </div>
      {/if}
    {/each}
  </div>
</div>
