<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements";
  import * as zag from "@zag-js/menu";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import { cn } from "./cn";
  import type { MenuItem, MenuState } from "./menu";
  import MenuPopup from "./MenuPopup.svelte";

  import { dir } from "./dir";
  // @midone-classes context-menu (written by npm run sync from spec/context-menu.js: change them there)
  const classes = {
    trigger: "[-webkit-touch-callout:none]",
  } as const;
  // @end

  type Props = {
    items: MenuItem[];
    /** The area a right click (or a long press) opens it on: {#snippet trigger(props)}<div {...props}>...</div>{/snippet} */
    trigger: Snippet<[HTMLAttributes<HTMLElement>]>;
    onSelect?: (value: string) => void;
    checked?: string[];
    onCheckedChange?: (values: string[]) => void;
    picked?: Record<string, string>;
    onPickedChange?: (picked: Record<string, string>) => void;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Where it opens from the pointer: "bottom-start", or "top" above it (a dock's menu). */
    placement?: "bottom-start" | "top" | "top-start" | "right-start";
    /** Off: the browser's own menu shows instead. */
    disabled?: boolean;
    /** Classes for the area. */
    triggerClass?: string;
    class?: string;
  };
  let { items, trigger, onSelect, checked = $bindable([]), onCheckedChange, picked = $bindable({}), onPickedChange, open = $bindable(), onOpenChange, placement = "bottom-start", disabled = false, triggerClass = "", class: className = "" }: Props = $props();
  const state: MenuState = {
    get ticked() { return checked; },
    tick: (value, on) => { checked = on ? [...checked, value] : checked.filter((v) => v !== value); onCheckedChange?.(checked); },
    get picked() { return picked; },
    pick: (name, value) => { picked = { ...picked, [name]: value }; onPickedChange?.(picked); },
    select: (value) => onSelect?.(value),
  };

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({ id, dir: $dir, open, onOpenChange: (d: { open: boolean }) => { open = d.open; onOpenChange?.(d.open); }, positioning: { strategy: "fixed" as const, placement, gutter: 4 }, onSelect: (d: { value: string }) => onSelect?.(d.value) }));
  const api = $derived(zag.connect(service, normalizeProps));
  $effect(() => { if (disabled) zag.connect(service, normalizeProps).setOpen(false); });
  // The area's props: a right click inside it that a menu nearer the pointer answered is left alone.
  const triggerProps = $derived.by(() => {
    const area = { "data-midone": "context-menu", class: cn(classes.trigger, triggerClass) };
    if (disabled) return area;
    const own = api.getContextTriggerProps() as Record<string, unknown> & { oncontextmenu?: (event: MouseEvent) => void };
    return { ...own, oncontextmenu: (event: MouseEvent) => !event.defaultPrevented && own.oncontextmenu?.(event), ...area };
  });
</script>

<!--
  <ContextMenu items={[{ value: "rename", label: "Rename" }]} onSelect={run}>
    {#snippet trigger(props)}<div {...props}>...</div>{/snippet}
  </ContextMenu>
-->
{@render trigger(triggerProps)}
<MenuPopup {api} {service} {items} {state} class={className} />
