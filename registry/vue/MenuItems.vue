<script setup lang="ts">
import type * as zag from "@zag-js/menu";
import type { MenuItem, MenuState } from "./menu";
import MenuSub from "./MenuSub.vue";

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

defineProps<{ api: zag.Api; service: zag.Service; items: MenuItem[]; state: MenuState }>();
const key = (item: MenuItem, i: number) => (item.type === "separator" || item.type === "label" ? i : item.type === "radio" ? `${item.name}:${item.value}` : item.value);
</script>

<template>
  <template v-for="(item, i) in items" :key="key(item, i)">
    <hr v-if="item.type === 'separator'" v-bind="api.getSeparatorProps()" :class="classes.separator" />
    <div v-else-if="item.type === 'label'" :class="classes.label">{{ item.label }}</div>
    <MenuSub v-else-if="item.type === 'submenu'" :parent="api" :parent-service="service" :item="item" :state="state" />
    <div
      v-else-if="item.type === 'checkbox'"
      v-bind="api.getOptionItemProps({ type: 'checkbox', value: item.value, disabled: item.disabled, closeOnSelect: false, checked: state.ticked.includes(item.value), onCheckedChange: (on: boolean) => state.tick(item.value, on) })"
      :class="classes.item"
    >
      <span :class="classes.check">
        <span v-bind="api.getItemIndicatorProps({ value: item.value, checked: state.ticked.includes(item.value) })"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>
      </span>
      {{ item.label }}
    </div>
    <div
      v-else-if="item.type === 'radio'"
      v-bind="api.getOptionItemProps({ type: 'radio', value: item.value, disabled: item.disabled, closeOnSelect: false, checked: state.picked[item.name] === item.value, onCheckedChange: (on: boolean) => on && state.pick(item.name, item.value) })"
      :class="classes.item"
    >
      <span :class="classes.radio"><span v-bind="api.getItemIndicatorProps({ value: item.value, checked: state.picked[item.name] === item.value })" :class="classes.dot" /></span>
      {{ item.label }}
    </div>
    <div v-else v-bind="api.getItemProps({ value: item.value, disabled: item.disabled })" :class="classes.item">
      <span v-if="item.icon" :class="classes.icon"><component :is="item.icon" /></span>{{ item.label }}<span v-if="item.shortcut" :class="classes.shortcut">{{ item.shortcut }}</span>
    </div>
  </template>
</template>
