<script lang="ts">
  import * as zag from "@zag-js/accordion";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import { cn } from "./cn";

  // @midone-classes accordion (written by npm run sync from spec/accordion.js: change them there)
  const classes = {
    root: {
      default: "flex flex-col",
      boxed: "flex flex-col gap-3",
    },
    item: {
      default: "border-b border-foreground/10 last:border-b-transparent",
      boxed: "rounded-xl border border-foreground/10 bg-background bg-linear-to-b from-transparent to-foreground/3 px-4 shadow-md/5 dark:to-foreground/5",
    },
    trigger: "flex w-full cursor-pointer items-center gap-2 rounded-md py-4 text-start font-medium outline-none hover:underline focus-visible:ring-3 focus-visible:ring-foreground/15 data-disabled:cursor-not-allowed data-disabled:opacity-50",
    indicator: "ms-auto flex opacity-70 transition [&>svg]:size-4 data-[state=open]:rotate-180",
    content: "pb-4 opacity-80 data-[state=open]:animate-in data-[state=open]:fade-in-0",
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
    id,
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
