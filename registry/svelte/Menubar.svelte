<script lang="ts">
  import { cn } from "./cn";
  import type { MenuItem, MenuState } from "./menu";
  import MenubarMenu from "./MenubarMenu.svelte";

  // @midone-classes menubar (written by npm run sync from spec/menubar.js: change them there)
  const classes = {
    root: "flex h-10 items-center gap-0.5",
    trigger: "flex h-8 cursor-default items-center rounded-control px-2.5 text-sm font-medium outline-none select-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring data-[state=open]:bg-accent",
  } as const;
  // @end

  type Props = {
    menus: { value: string; label: string; items: MenuItem[] }[];
    /** An item picked, in any of the menus. */
    onSelect?: (value: string) => void;
    /** The ticked checkbox items and picked radio items of every menu. */
    checked?: string[];
    onCheckedChange?: (values: string[]) => void;
    picked?: Record<string, string>;
    onPickedChange?: (picked: Record<string, string>) => void;
    class?: string;
  };
  let { menus, onSelect, checked = $bindable([]), onCheckedChange, picked = $bindable({}), onPickedChange, class: className = "" }: Props = $props();
  const shared: MenuState = {
    get ticked() { return checked; },
    tick: (value, on) => { checked = on ? [...checked, value] : checked.filter((v) => v !== value); onCheckedChange?.(checked); },
    get picked() { return picked; },
    pick: (name, value) => { picked = { ...picked, [name]: value }; onPickedChange?.(picked); },
    select: (value) => onSelect?.(value),
  };
  // Which menu is open: one at a time, and once one is, the others open on hover.
  let open = $state<string | null>(null);
  const setOpen = (value: string, on: boolean) => (open = on ? value : open === value ? null : open);
  const go = (from: string, step: number) => {
    const i = menus.findIndex((m) => m.value === from);
    open = menus[(i + step + menus.length) % menus.length].value;
  };
</script>

<!-- <Menubar menus={[{ value: "file", label: "File", items: [{ value: "new", label: "New", shortcut: "⌘N" }] }]} onSelect={run} /> -->
<div role="menubar" data-midone="menubar" class={cn(classes.root, className)}>
  {#each menus as menu (menu.value)}
    <MenubarMenu {menu} open={open === menu.value} barOpen={open !== null} state={shared} onOpenChange={(on) => setOpen(menu.value, on)} onStep={(step) => go(menu.value, step)} />
  {/each}
</div>
