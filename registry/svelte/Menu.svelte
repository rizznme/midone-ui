<script lang="ts">
  import type { HTMLButtonAttributes } from "svelte/elements";
  import * as zag from "@zag-js/menu";
  import { normalizeProps, useMachine } from "@zag-js/svelte";
  import type { Snippet } from "svelte";
  import type { MenuItem, MenuState } from "./menu";
  import MenuPopup from "./MenuPopup.svelte";

  import { dir } from "./dir";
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
    /** The picked radio item of each name ({ sort: "newest" }); bind:picked to keep them. */
    picked?: Record<string, string>;
    onPickedChange?: (picked: Record<string, string>) => void;
    /** Open from code; bind:open, or leave it to the trigger. */
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    placement?: "bottom-start" | "bottom-end" | "bottom" | "top-start" | "top-end" | "top" | "right-start" | "left-start";
    class?: string;
  };
  let { items, trigger, onSelect, header, checked = $bindable([]), onCheckedChange, picked = $bindable({}), onPickedChange, open = $bindable(), onOpenChange, placement = "bottom-start", class: className = "" }: Props = $props();
  const state: MenuState = {
    get ticked() { return checked; },
    tick: (value, on) => { checked = on ? [...checked, value] : checked.filter((v) => v !== value); onCheckedChange?.(checked); },
    get picked() { return picked; },
    pick: (name, value) => { picked = { ...picked, [name]: value }; onPickedChange?.(picked); },
    select: (value) => onSelect?.(value),
  };

  const id = $props.id();
  const service = useMachine(zag.machine, () => ({ id, dir: $dir, open, onOpenChange: (d: { open: boolean }) => { open = d.open; onOpenChange?.(d.open); }, positioning: { strategy: "fixed" as const, placement }, onSelect: (d: { value: string }) => onSelect?.(d.value) }));
  const api = $derived(zag.connect(service, normalizeProps));
</script>

<!--
  <Menu items={[{ value: "edit", label: "Edit" }, { type: "separator" }, { value: "delete", label: "Delete" }]} onSelect={run}>
    {#snippet trigger(props)}<Button {...props}>Actions</Button>{/snippet}
  </Menu>
-->
{@render trigger(api.getTriggerProps())}
<MenuPopup {api} {service} {items} {state} {header} class={className} />
