<script setup lang="ts">
import * as zag from "@zag-js/checkbox";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

// @midone-classes checkbox (written by npm run sync from spec/checkbox.js: change them there)
const classes = {
  checkbox: {
    root: "inline-flex items-center gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
    control: "relative flex shrink-0 items-center justify-center border border-foreground/15 bg-background shadow-md/5 transition dark:border-foreground/25 data-focus-visible:ring-3 data-focus-visible:ring-foreground/15 size-4 rounded-md data-[state=checked]:border-foreground/40 data-[state=indeterminate]:border-foreground/40",
    indicator: "flex size-3 [&>svg]:size-3 [&>svg]:stroke-3",
    label: "select-none",
  },
  radio: {
    root: "flex flex-col gap-2.5 data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-x-5 [&>[data-part=label]]:basis-full",
    label: "mb-0.5 font-medium",
    item: "inline-flex items-center gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
    control: "relative flex shrink-0 items-center justify-center border border-foreground/15 bg-background shadow-md/5 transition dark:border-foreground/25 data-focus-visible:ring-3 data-focus-visible:ring-foreground/15 size-4 rounded-full before:size-2 before:rounded-full before:bg-foreground before:opacity-0 before:transition data-[state=checked]:border-foreground/40 data-[state=checked]:before:opacity-100",
    text: "select-none",
  },
} as const;
// @end

const props = defineProps<{ label?: string; defaultChecked?: boolean | "indeterminate"; disabled?: boolean; name?: string; value?: string; class?: string }>();
const checked = defineModel<boolean | "indeterminate">("checked", { default: undefined });
const emit = defineEmits<{ checkedChange: [checked: boolean | "indeterminate"] }>();

const id = useId()!;
const service = useMachine(zag.machine, () => ({
  id,
  checked: checked.value,
  defaultChecked: props.defaultChecked,
  disabled: props.disabled,
  name: props.name,
  value: props.value,
  onCheckedChange: (details: { checked: boolean | "indeterminate" }) => {
    checked.value = details.checked;
    emit("checkedChange", details.checked);
  },
}));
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
