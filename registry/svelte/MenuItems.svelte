<script lang="ts">
  import type * as zag from "@zag-js/menu";
  import type { MenuItem, MenuState } from "./menu";
  import MenuSub from "./MenuSub.svelte";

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
    radio: "flex size-4 shrink-0 items-center justify-center rounded-full border border-input bg-card in-data-[state=checked]:border-primary in-data-[state=checked]:bg-primary",
    dot: "size-1.5 rounded-full bg-primary-foreground",
    label: "px-2.5 pt-1.5 pb-1 text-xs font-medium text-muted-foreground",
    subtrigger: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50 data-[state=open]:bg-accent",
    chevron: "ms-auto size-4 shrink-0 text-muted-foreground rtl:-scale-x-100",
  } as const;
  // @end

  let { api, service, items, state }: { api: zag.Api; service: zag.Service; items: MenuItem[]; state: MenuState } = $props();
  const key = (item: MenuItem, i: number) => (item.type === "separator" || item.type === "label" ? i : item.type === "radio" ? `${item.name}:${item.value}` : item.value);
</script>

{#each items as item, i (key(item, i))}
  {#if item.type === "separator"}
    <hr {...api.getSeparatorProps()} class={classes.separator} />
  {:else if item.type === "label"}
    <div class={classes.label}>{item.label}</div>
  {:else if item.type === "submenu"}
    <MenuSub parent={api} parentService={service} {item} {state} />
  {:else if item.type === "checkbox"}
    <div {...api.getOptionItemProps({ type: "checkbox", value: item.value, disabled: item.disabled, closeOnSelect: false, checked: state.ticked.includes(item.value), onCheckedChange: (on: boolean) => state.tick(item.value, on) })} class={classes.item}>
      <span class={classes.check}>
        <span {...api.getItemIndicatorProps({ value: item.value, checked: state.ticked.includes(item.value) })}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>
      </span>
      {item.label}
    </div>
  {:else if item.type === "radio"}
    {@const name = item.name}
    {@const value = item.value}
    <div {...api.getOptionItemProps({ type: "radio", value, disabled: item.disabled, closeOnSelect: false, checked: state.picked[name] === value, onCheckedChange: (on: boolean) => on && state.pick(name, value) })} class={classes.item}>
      <span class={classes.radio}><span {...api.getItemIndicatorProps({ value, checked: state.picked[name] === value })} class={classes.dot}></span></span>
      {item.label}
    </div>
  {:else}
    <div {...api.getItemProps({ value: item.value, disabled: item.disabled })} class={classes.item}>
      {#if item.icon}<span class={classes.icon}><item.icon /></span>{/if}{item.label}{#if item.shortcut}<span class={classes.shortcut}>{item.shortcut}</span>{/if}
    </div>
  {/if}
{/each}
