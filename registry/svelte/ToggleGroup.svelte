<script module lang="ts">
  export type ToggleItem = { value: string; label: string; disabled?: boolean; "aria-label"?: string };
</script>

<script lang="ts">
  import * as zag from "@zag-js/toggle-group";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes toggle-group (written by npm run sync from spec/toggle-group.js: change them there)
  const classes = {
    root: "inline-flex items-center gap-0.5 rounded-control bg-muted p-0.5 data-disabled:opacity-50",
    item: "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-item font-medium whitespace-nowrap text-muted-foreground outline-none transition-[color,background-color,box-shadow] duration-150 ease-out hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring data-[state=on]:bg-card data-[state=on]:text-foreground data-[state=on]:shadow-control disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-3.5 [&_svg]:shrink-0",
    size: {
      sm: "h-6 px-2 text-xs",
      md: "h-7 px-3 text-sm",
      lg: "h-8 px-3.5 text-sm",
    },
  } as const;
  // @end

  type Props = {
    items: ToggleItem[];
    size?: keyof typeof classes.size;
    value?: string[];
    defaultValue?: string[];
    multiple?: boolean;
    disabled?: boolean;
    onValueChange?: (value: string[]) => void;
    /** Draws an item (an icon beside its label); the label alone otherwise. */
    item?: Snippet<[ToggleItem]>;
    "aria-label"?: string;
    class?: string;
  };
  let { items, size = "md", value = $bindable(), defaultValue, multiple, disabled, onValueChange, item: itemSnippet, "aria-label": ariaLabel, class: className = "" }: Props = $props();

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({
    id, dir: $dir,
    value,
    defaultValue,
    multiple,
    disabled,
    deselectable: !!multiple,
    onValueChange: (d: { value: string[] }) => {
      value = d.value;
      onValueChange?.(d.value);
    },
  }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!-- <ToggleGroup bind:value={view} aria-label="View" items={[{ value: "list", label: "List" }, { value: "grid", label: "Grid" }]} /> -->
<div {...api.getRootProps()} data-midone="toggle-group" aria-label={ariaLabel} class={cn(classes.root, className)}>
  {#each items as item (item.value)}
    <button {...api.getItemProps({ value: item.value, disabled: item.disabled })} aria-label={item["aria-label"]} class={cn(classes.item, classes.size[size])}>
      {#if itemSnippet}{@render itemSnippet(item)}{:else}{item.label}{/if}
    </button>
  {/each}
</div>
