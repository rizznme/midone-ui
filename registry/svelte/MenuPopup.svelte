<script lang="ts">
  import type * as zag from "@zag-js/menu";
  import type { Snippet } from "svelte";
  import { cn } from "./cn";
  import type { MenuItem, MenuState } from "./menu";
  import MenuItems from "./MenuItems.svelte";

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

  // The open list of a menu whose machine is made by Menu, Context Menu, Menubar or a submenu.
  let { api, service, items, state, header, class: className = "" }: { api: zag.Api; service: zag.Service; items: MenuItem[]; state: MenuState; header?: Snippet; class?: string } = $props();
</script>

<div {...api.getPositionerProps()} class={classes.positioner}>
  <div {...api.getContentProps()} data-midone="menu" class={cn(classes.content, className)}>
    {#if header}<div class={classes.header}>{@render header()}</div>{/if}
    <MenuItems {api} {service} {items} {state} />
  </div>
</div>
