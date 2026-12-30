<script lang="ts">
  import * as zag from "@zag-js/tabs";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes tabs (written by npm run sync from spec/tabs.js: change them there)
  const classes = {
    root: "flex flex-col gap-3",
    list: "relative isolate flex h-9 w-fit max-w-full items-center gap-0.5 overflow-x-auto rounded-control bg-muted/60 p-[3px] [scrollbar-width:none]",
    indicator: "-z-1 h-(--height) w-(--width) rounded-item bg-card shadow-control ring-1 ring-input transition-all duration-250 ease-out dark:bg-input",
    trigger: "relative h-full shrink-0 cursor-pointer rounded-item px-3 text-sm whitespace-nowrap font-medium text-muted-foreground outline-none hover:text-foreground data-selected:text-foreground data-focus-visible:ring-3 data-focus-visible:ring-ring data-disabled:cursor-not-allowed data-disabled:opacity-50",
    content: "outline-none transition-[opacity,translate] duration-200 ease-out starting:translate-y-1 starting:opacity-0",
  } as const;
  // @end

  type TabItem = { value: string; label: string; disabled?: boolean };
  type Props = {
    items: TabItem[];
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string) => void;
    /** What each tab shows: {#snippet content(value)}...{/snippet} */
    content: Snippet<[string]>;
    class?: string;
  };
  let { items, value = $bindable(), defaultValue, onValueChange, content, class: className = "" }: Props = $props();

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({
    id, dir: $dir,
    value,
    defaultValue: defaultValue ?? items[0]?.value,
    onValueChange: (details: { value: string }) => {
      value = details.value;
      onValueChange?.(details.value);
    },
  }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!--
  <Tabs items={[{ value: "overview", label: "Overview" }, { value: "orders", label: "Orders" }]}>
    {#snippet content(value)}{value === "overview" ? "The overview." : "Every order."}{/snippet}
  </Tabs>
-->
<div {...api.getRootProps()} data-midone="tabs" class={cn(classes.root, className)}>
  <div {...api.getListProps()} class={classes.list}>
    {#each items as item (item.value)}
      <button {...api.getTriggerProps({ value: item.value, disabled: item.disabled })} class={classes.trigger}>{item.label}</button>
    {/each}
    <div {...api.getIndicatorProps()} class={classes.indicator}></div>
  </div>
  {#each items as item (item.value)}
    <div {...api.getContentProps({ value: item.value })} class={classes.content}>{@render content(item.value)}</div>
  {/each}
</div>
