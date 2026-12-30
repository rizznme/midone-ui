<script setup lang="ts">
import * as zag from "@zag-js/checkbox";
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

const props = defineProps<{ label?: string; defaultChecked?: boolean | "indeterminate"; disabled?: boolean; name?: string; value?: string; class?: string }>();
const checked = defineModel<boolean | "indeterminate" | undefined>("checked", { default: undefined });
const emit = defineEmits<{ checkedChange: [checked: boolean | "indeterminate"] }>();

const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({
  id, dir: dir.value,
  checked: checked.value,
  defaultChecked: props.defaultChecked,
  disabled: props.disabled,
  name: props.name,
  value: props.value,
  onCheckedChange: (details: { checked: boolean | "indeterminate" }) => {
    checked.value = details.checked;
    emit("checkedChange", details.checked);
  },
})));
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!-- <Checkbox v-model:checked="accepted" label="Accept the terms" /> -->
<template>
  <label v-bind="api.getRootProps()" data-midone="checkbox" :class="cn(classes.checkbox.root, props.class)">
    <input v-bind="api.getHiddenInputProps()" />
    <span v-bind="api.getControlProps()" :class="classes.checkbox.control">
      <span v-bind="api.getIndicatorProps()" :class="classes.checkbox.indicator">
        <svg v-if="api.indeterminate" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14" /></svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
      </span>
    </span>
    <span v-if="label" v-bind="api.getLabelProps()" :class="classes.checkbox.label">{{ label }}</span>
  </label>
</template>
