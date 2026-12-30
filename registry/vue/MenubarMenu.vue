<script setup lang="ts">
import * as zag from "@zag-js/menu";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import type { MenuItem, MenuState } from "./menu";
import MenuPopup from "./MenuPopup.vue";

import { useDir } from "./dir";
// @midone-classes menubar (written by npm run sync from spec/menubar.js: change them there)
const classes = {
  root: "flex h-10 items-center gap-0.5",
  trigger: "flex h-8 cursor-default items-center rounded-control px-2.5 text-sm font-medium outline-none select-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring data-[state=open]:bg-accent",
} as const;
// @end

// One menu of a Menubar: its button in the bar and its list.
const props = defineProps<{ menu: { value: string; label: string; items: MenuItem[] }; open: boolean; barOpen: boolean; state: MenuState }>();
const emit = defineEmits<{ openChange: [open: boolean]; step: [step: number] }>();
const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({ id, dir: dir.value, open: props.open, onOpenChange: (d: { open: boolean }) => emit("openChange", d.open), positioning: { strategy: "fixed" as const, placement: "bottom-start" as const, gutter: 4 }, onSelect: (d: { value: string }) => props.state.select(d.value) })));
const api = computed(() => zag.connect(service, normalizeProps));
// Left and right go along the bar (mirrored right to left), except the key that opens a submenu.
const onKeydown = (event: KeyboardEvent) => {
  const item = event.target as HTMLElement;
  const rtl = getComputedStyle(item).direction === "rtl";
  if (event.key === (rtl ? "ArrowLeft" : "ArrowRight") && item.getAttribute("aria-haspopup") === "menu") return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  emit("step", (event.key === "ArrowLeft") !== rtl ? -1 : 1);
};
</script>

<template>
  <div class="contents" @keydown.capture="onKeydown">
    <button v-bind="api.getTriggerProps()" role="menuitem" :class="classes.trigger" @pointerenter="barOpen && !open && emit('openChange', true)">{{ menu.label }}</button>
    <MenuPopup :api="api" :service="service" :items="menu.items" :state="state" />
  </div>
</template>
