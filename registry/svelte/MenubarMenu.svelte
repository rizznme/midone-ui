<script lang="ts">
  import * as zag from "@zag-js/menu";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { MenuItem, MenuState } from "./menu";
  import MenuPopup from "./MenuPopup.svelte";

  import { dir } from "./dir";
  // @midone-classes menubar (written by npm run sync from spec/menubar.js: change them there)
  const classes = {
    root: "flex h-10 items-center gap-0.5",
    trigger: "flex h-8 cursor-default items-center rounded-control px-2.5 text-sm font-medium outline-none select-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring data-[state=open]:bg-accent",
  } as const;
  // @end

  // One menu of a Menubar: its button in the bar and its list.
  type Props = { menu: { value: string; label: string; items: MenuItem[] }; open: boolean; barOpen: boolean; state: MenuState; onOpenChange: (open: boolean) => void; onStep: (step: number) => void };
  let { menu, open, barOpen, state, onOpenChange, onStep }: Props = $props();
  const id = $props.id();
  const service = useMachine(zag.machine, () => ({ id, dir: $dir, open, onOpenChange: (d: { open: boolean }) => onOpenChange(d.open), positioning: { strategy: "fixed" as const, placement: "bottom-start" as const, gutter: 4 }, onSelect: (d: { value: string }) => state.select(d.value) }));
  const api = $derived(zag.connect(service, normalizeProps));
  // Left and right go along the bar (mirrored right to left), except the key that opens a submenu.
  const onkeydown = (event: KeyboardEvent) => {
    const item = event.target as HTMLElement;
    const rtl = getComputedStyle(item).direction === "rtl";
    if (event.key === (rtl ? "ArrowLeft" : "ArrowRight") && item.getAttribute("aria-haspopup") === "menu") return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    onStep((event.key === "ArrowLeft") !== rtl ? -1 : 1);
  };
</script>

<div class="contents" onkeydowncapture={onkeydown}>
  <button {...api.getTriggerProps()} role="menuitem" class={classes.trigger} onpointerenter={() => barOpen && !open && onOpenChange(true)}>{menu.label}</button>
  <MenuPopup {api} {service} items={menu.items} {state} />
</div>
