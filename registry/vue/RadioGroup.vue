<script setup lang="ts">
import * as zag from "@zag-js/radio-group";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes checkbox (written by npm run sync from spec/checkbox.js: change them there)
const classes = {
  checkbox: {
    root: "inline-flex items-center gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
    control: "relative flex shrink-0 items-center justify-center border border-input bg-card shadow-control transition-[color,background-color,border-color,box-shadow,scale] duration-150 ease-out active:scale-90 data-focus-visible:ring-3 data-focus-visible:ring-ring size-4 rounded-[calc(var(--radius-item)-2px)] data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground",
    indicator: "flex size-3 [&>svg]:size-3 [&>svg]:stroke-3 transition-[scale,opacity] duration-200 ease-spring starting:scale-50 starting:opacity-0",
    label: "select-none",
  },
  radio: {
    root: "flex flex-col gap-2.5 data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-x-5 [&>[data-part=label]]:basis-full",
    label: "mb-0.5 font-medium",
    item: "inline-flex items-start gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
    control: "relative flex shrink-0 items-center justify-center border border-input bg-card shadow-control transition-[color,background-color,border-color,box-shadow,scale] duration-150 ease-out active:scale-90 data-focus-visible:ring-3 data-focus-visible:ring-ring mt-0.5 size-4 rounded-full before:size-2 before:scale-0 before:rounded-full before:bg-primary before:opacity-0 before:transition-[opacity,scale] before:duration-200 before:ease-spring data-[state=checked]:border-primary data-[state=checked]:before:scale-100 data-[state=checked]:before:opacity-100",
    text: "select-none",
    description: "mt-0.5 block text-xs text-muted-foreground",
  },
} as const;
// @end

export type RadioItem = { value: string; label: string; description?: string; disabled?: boolean };
const props = withDefaults(
  defineProps<{ items: RadioItem[]; label?: string; defaultValue?: string | null; name?: string; orientation?: "vertical" | "horizontal"; disabled?: boolean; class?: string }>(),
  { orientation: "vertical" },
);
const value = defineModel<string | null>();
const emit = defineEmits<{ valueChange: [value: string | null] }>();

const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({
  id, dir: dir.value,
  value: value.value,
  defaultValue: props.defaultValue,
  name: props.name,
  orientation: props.orientation,
  disabled: props.disabled,
  onValueChange: (details: { value: string | null }) => {
    value.value = details.value;
    emit("valueChange", details.value);
  },
})));
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!-- <RadioGroup v-model="plan" label="Plan" :items="[{ value: 'monthly', label: 'Monthly' }, { value: 'yearly', label: 'Yearly' }]" /> -->
<template>
  <div v-bind="api.getRootProps()" data-midone="radio-group" :class="cn(classes.radio.root, props.class)">
    <span v-if="label" v-bind="api.getLabelProps()" :class="classes.radio.label">{{ label }}</span>
    <label v-for="item in items" :key="item.value" v-bind="api.getItemProps(item)" :class="classes.radio.item">
      <input v-bind="api.getItemHiddenInputProps(item)" />
      <span v-bind="api.getItemControlProps(item)" :class="classes.radio.control" />
      <span v-bind="api.getItemTextProps(item)" :class="classes.radio.text">{{ item.label }}<span v-if="item.description" data-midone-part="description" :class="classes.radio.description">{{ item.description }}</span></span>
    </label>
  </div>
</template>
