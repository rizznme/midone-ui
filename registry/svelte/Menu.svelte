<script lang="ts">
  import type { HTMLButtonAttributes } from "svelte/elements";
  import * as zag from "@zag-js/menu";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Component, Snippet } from "svelte";
  import { cn } from "./cn";

  // @midone-classes menu (written by npm run sync from spec/menu.js: change them there)
  const classes = {
    positioner: "z-50",
    content: "min-w-48 p-1.5 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
    item: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
    shortcut: "ms-auto ps-4 text-xs text-muted-foreground",
    icon: "flex size-4 shrink-0 items-center justify-center text-muted-foreground [&>svg]:size-4",
    header: "mb-1.5 border-b border-border px-2.5 pt-1.5 pb-2.5",
    separator: "my-1.5 border-border",
    check: "flex size-4 shrink-0 items-center justify-center rounded-[5px] border border-input bg-card text-primary-foreground in-data-[state=checked]:border-primary in-data-[state=checked]:bg-primary [&_svg]:size-3",
  } as const;
  // @end

  // icon: a component drawn before the label, e.g. icon: User from @lucide/svelte.
  type MenuItem = { value: string; label: string; shortcut?: string; icon?: Component; disabled?: boolean; type?: "checkbox" } | { type: "separator" };
  type Props = {
    items: MenuItem[];
    /** The button that opens it: {#snippet trigger(props)}<Button {...props}>Actions</Button>{/snippet} */
    trigger: Snippet<[HTMLButtonAttributes]>;
    onSelect?: (value: string) => void;
    /** Sits above the items, ruled off from them: who is signed in, say. */
    header?: Snippet;
    /** The ticked checkbox items (their values); bind:checked to keep them. */
    checked?: string[];
    onCheckedChange?: (values: string[]) => void;
    class?: string;
  };
  let { items, trigger, onSelect, header, checked = $bindable([]), onCheckedChange, class: className = "" }: Props = $props();
  const tick = (value: string, on: boolean) => {
    checked = on ? [...checked, value] : checked.filter((v) => v !== value);
    onCheckedChange?.(checked);
  };

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({ id, positioning: { strategy: "fixed" as const }, onSelect: (details: { value: string }) => onSelect?.(details.value) }));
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
    {#if header}<div class={classes.header}>{@render header()}</div>{/if}
    {#each items as item, i (item.type === "separator" ? i : item.value)}
      {#if item.type === "separator"}
        <hr {...api.getSeparatorProps()} class={classes.separator} />
      {:else if item.type === "checkbox"}
        <div {...api.getOptionItemProps({ type: "checkbox", value: item.value, disabled: item.disabled, closeOnSelect: false, checked: checked.includes(item.value), onCheckedChange: (on: boolean) => tick(item.value, on) })} class={classes.item}>
          <span class={classes.check}>
            <span {...api.getItemIndicatorProps({ value: item.value, checked: checked.includes(item.value) })}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>
          </span>
          {item.label}
        </div>
      {:else}
        <div {...api.getItemProps({ value: item.value, disabled: item.disabled })} class={classes.item}>
          {#if item.icon}<span class={classes.icon}><item.icon /></span>{/if}{item.label}{#if item.shortcut}<span class={classes.shortcut}>{item.shortcut}</span>{/if}
        </div>
      {/if}
    {/each}
  </div>
</div>
