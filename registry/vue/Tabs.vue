<script setup lang="ts">
import * as zag from "@zag-js/tabs";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes tabs (written by npm run sync from spec/tabs.js: change them there)
const classes = {
  root: "flex flex-col gap-3",
  list: "relative isolate flex h-9 w-fit max-w-full items-center gap-0.5 overflow-x-auto rounded-control bg-muted/60 p-[3px] [scrollbar-width:none]",
  indicator: "-z-1 h-(--height) w-(--width) rounded-item bg-card shadow-control ring-1 ring-input transition-all duration-250 ease-out dark:bg-input",
  trigger: "relative h-full shrink-0 cursor-pointer rounded-item px-3 text-sm whitespace-nowrap font-medium text-muted-foreground outline-none hover:text-foreground data-selected:text-foreground data-focus-visible:ring-3 data-focus-visible:ring-ring data-disabled:cursor-not-allowed data-disabled:opacity-50",
  content: "outline-none transition-[opacity,translate] duration-200 ease-out starting:translate-y-1 starting:opacity-0",
} as const;
// @end

export type TabItem = { value: string; label: string; disabled?: boolean };
const props = defineProps<{ items: TabItem[]; defaultValue?: string | null; class?: string }>();
const value = defineModel<string | null>();
const emit = defineEmits<{ valueChange: [value: string] }>();

const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({
  id, dir: dir.value,
  value: value.value,
  defaultValue: props.defaultValue ?? props.items[0]?.value,
  onValueChange: (details: { value: string }) => {
    value.value = details.value;
    emit("valueChange", details.value);
  },
})));
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!--
  <Tabs :items="[{ value: 'overview', label: 'Overview' }, { value: 'orders', label: 'Orders' }]">
    <template #overview>The overview.</template>
    <template #orders>Every order.</template>
  </Tabs>
-->
<template>
  <div v-bind="api.getRootProps()" data-midone="tabs" :class="cn(classes.root, props.class)">
    <div v-bind="api.getListProps()" :class="classes.list">
      <button v-for="item in items" :key="item.value" v-bind="api.getTriggerProps({ value: item.value, disabled: item.disabled })" :class="classes.trigger">{{ item.label }}</button>
      <div v-bind="api.getIndicatorProps()" :class="classes.indicator" />
    </div>
    <div v-for="item in items" :key="item.value" v-bind="api.getContentProps({ value: item.value })" :class="classes.content"><slot :name="item.value" /></div>
  </div>
</template>
