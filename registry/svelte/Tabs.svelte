<script lang="ts">
  import * as zag from "@zag-js/tabs";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import { cn } from "./cn";

  // @midone-classes tabs (written by npm run sync from spec/tabs.js: change them there)
  const classes = {
    root: "flex flex-col gap-2.5",
    list: "relative isolate flex w-fit gap-1 rounded-2xl border border-foreground/10 bg-foreground/5 p-1 backdrop-blur-lg dark:bg-background/10",
    indicator: "-z-1 h-(--height) w-(--width) rounded-xl bg-background shadow-md transition-all duration-200 dark:bg-foreground/10",
    trigger: "relative h-9 cursor-pointer rounded-xl px-5 text-sm font-medium opacity-80 outline-none hover:bg-foreground/5 data-selected:opacity-100 data-selected:hover:bg-transparent data-focus-visible:ring-3 data-focus-visible:ring-foreground/15 data-disabled:cursor-not-allowed data-disabled:opacity-40",
    content: "outline-none",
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
    id,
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
