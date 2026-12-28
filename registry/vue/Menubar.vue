<script setup lang="ts">
import { computed, ref } from "vue";
import { cn } from "./cn";
import { menuState, type MenuItem } from "./menu";
import MenubarMenu from "./MenubarMenu.vue";

// @midone-classes menubar (written by npm run sync from spec/menubar.js: change them there)
const classes = {
  root: "flex h-10 items-center gap-0.5",
  trigger: "flex h-8 cursor-default items-center rounded-control px-2.5 text-sm font-medium outline-none select-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring data-[state=open]:bg-accent",
} as const;
// @end

export type MenubarMenuItem = { value: string; label: string; items: MenuItem[] };
const props = defineProps<{ menus: MenubarMenuItem[]; class?: string }>();
const emit = defineEmits<{ select: [value: string] }>();
// The ticked checkbox items and picked radio items of every menu.
const checked = defineModel<string[]>("checked", { default: () => [] });
const picked = defineModel<Record<string, string>>("picked", { default: () => ({}) });
const state = computed(() => menuState(checked, picked, (value) => emit("select", value)));
// Which menu is open: one at a time, and once one is, the others open on hover.
const open = ref<string | null>(null);
const setOpen = (value: string, on: boolean) => (open.value = on ? value : open.value === value ? null : open.value);
const go = (from: string, step: number) => {
  const i = props.menus.findIndex((m) => m.value === from);
  open.value = props.menus[(i + step + props.menus.length) % props.menus.length].value;
};
</script>

<!-- <Menubar :menus="[{ value: 'file', label: 'File', items: [{ value: 'new', label: 'New', shortcut: '⌘N' }] }]" @select="run" /> -->
<template>
  <div role="menubar" data-midone="menubar" :class="cn(classes.root, props.class)">
    <MenubarMenu
      v-for="menu in menus"
      :key="menu.value"
      :menu="menu"
      :open="open === menu.value"
      :bar-open="open !== null"
      :state="state"
      @open-change="(on: boolean) => setOpen(menu.value, on)"
      @step="(step: number) => go(menu.value, step)"
    />
  </div>
</template>
