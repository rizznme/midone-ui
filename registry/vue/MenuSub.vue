<script setup lang="ts">
import * as zag from "@zag-js/menu";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, onMounted, useId } from "vue";
import type { MenuItem, MenuState } from "./menu";
import MenuPopup from "./MenuPopup.vue";

import { useDir } from "./dir";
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

// An item that opens a menu beside it: its own machine, told who its parent is.
const props = defineProps<{ parent: zag.Api; parentService: zag.Service; item: Extract<MenuItem, { type: "submenu" }>; state: MenuState }>();
const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({ id, dir: dir.value, positioning: { strategy: "fixed" as const, placement: "right-start" as const, gutter: 4 }, onSelect: (d: { value: string }) => props.state.select(d.value) })));
const api = computed(() => zag.connect(service, normalizeProps));
onMounted(() => {
  zag.connect(props.parentService, normalizeProps).setChild(service);
  zag.connect(service, normalizeProps).setParent(props.parentService);
});
</script>

<template>
  <div v-bind="parent.getTriggerItemProps(api)" :data-disabled="item.disabled || undefined" :class="classes.subtrigger">
    <span v-if="item.icon" :class="classes.icon"><component :is="item.icon" /></span>{{ item.label }}<svg :class="classes.chevron" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg>
  </div>
  <MenuPopup :api="api" :service="service" :items="item.items" :state="state" />
</template>
