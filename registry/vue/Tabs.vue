<script setup lang="ts">
import * as zag from "@zag-js/tabs";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

// @midone-classes tabs (written by npm run sync from spec/tabs.js: change them there)
const classes = {
  root: "flex flex-col gap-2.5",
  list: "relative isolate flex w-fit gap-1 rounded-2xl border border-foreground/10 bg-foreground/5 p-1 backdrop-blur-lg dark:bg-background/10",
  indicator: "-z-1 h-(--height) w-(--width) rounded-xl bg-background shadow-md transition-all duration-200 dark:bg-foreground/10",
  trigger: "relative h-9 cursor-pointer rounded-xl px-5 text-sm font-medium opacity-80 outline-none hover:bg-foreground/5 data-selected:opacity-100 data-selected:hover:bg-transparent data-focus-visible:ring-3 data-focus-visible:ring-foreground/15 data-disabled:cursor-not-allowed data-disabled:opacity-40",
  content: "outline-none",
} as const;
// @end

export type TabItem = { value: string; label: string; disabled?: boolean };
const props = defineProps<{ items: TabItem[]; defaultValue?: string | null; class?: string }>();
const value = defineModel<string | null>({ default: undefined });
const emit = defineEmits<{ valueChange: [value: string] }>();

const id = useId()!;
const service = useMachine(zag.machine, () => ({
  id,
  value: value.value,
  defaultValue: props.defaultValue ?? props.items[0]?.value,
  onValueChange: (details: { value: string }) => {
    value.value = details.value;
    emit("valueChange", details.value);
  },
}));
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
