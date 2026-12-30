<script lang="ts">
  import * as zag from "@zag-js/accordion";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import { cn } from "./cn";

  import { dir } from "./dir";
  // @midone-classes accordion (written by npm run sync from spec/accordion.js: change them there)
  const classes = {
    root: {
      default: "flex flex-col",
      boxed: "flex flex-col gap-3",
    },
    item: {
      default: "border-b border-border last:border-b-transparent",
      boxed: "rounded-box border border-border bg-card bg-linear-to-b from-transparent to-accent shadow-box px-4",
    },
    trigger: "flex w-full cursor-pointer items-center gap-2 rounded-item py-4 text-start font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring hover:underline data-disabled:cursor-not-allowed data-disabled:opacity-50",
    indicator: "ms-auto flex text-muted-foreground transition-[rotate] duration-200 ease-out [&>svg]:size-4 data-[state=open]:rotate-180",
    content: "overflow-hidden pb-4 text-muted-foreground [interpolate-size:allow-keywords] transition-[height,opacity,padding-bottom,display] duration-250 ease-out transition-discrete starting:h-0 starting:pb-0 starting:opacity-0 data-[state=closed]:h-0 data-[state=closed]:pb-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-200",
  } as const;
  // @end

  type AccordionItem = { value: string; title: string; disabled?: boolean };
  type Props = {
    items: AccordionItem[];
    variant?: "default" | "boxed";
    multiple?: boolean;
    collapsible?: boolean;
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
    /** What each item holds: {#snippet content(value)}...{/snippet} */
    content: Snippet<[string]>;
    class?: string;
  };
  let { items, variant = "default", multiple, collapsible = true, value = $bindable(), defaultValue, onValueChange, content, class: className = "" }: Props = $props();

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({
    id, dir: $dir,
    multiple,
    collapsible,
    value,
    defaultValue,
    onValueChange: (d: { value: string[] }) => { value = d.value; onValueChange?.(d.value); },
  }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!-- <Accordion items={[{ value: "shipping", title: "How long does shipping take?" }]}>{#snippet content(value)}Two to four days.{/snippet}</Accordion> -->
<div {...api.getRootProps()} data-midone="accordion" class={cn(classes.root[variant], className)}>
  {#each items as item (item.value)}
    <div {...api.getItemProps({ value: item.value, disabled: item.disabled })} class={classes.item[variant]}>
      <button {...api.getItemTriggerProps({ value: item.value, disabled: item.disabled })} class={classes.trigger}>
        {item.title}
        <span {...api.getItemIndicatorProps({ value: item.value, disabled: item.disabled })} class={classes.indicator}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>
        </span>
      </button>
      <div {...api.getItemContentProps({ value: item.value, disabled: item.disabled })} class={classes.content}>{@render content(item.value)}</div>
    </div>
  {/each}
</div>
