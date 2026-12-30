<script setup lang="ts">
import * as zag from "@zag-js/number-input";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes number-input (written by npm run sync from spec/number-input.js: change them there)
const classes = {
  root: "grid gap-1.5",
  label: "text-sm font-medium",
  control: "flex w-full items-stretch overflow-hidden rounded-control border border-input bg-card shadow-control transition-[box-shadow,border-color] duration-150 ease-out focus-within:ring-3 focus-within:ring-ring data-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:opacity-50",
  size: {
    sm: "h-8 text-xs",
    md: "h-9 text-sm",
    lg: "h-10 text-base",
  },
  input: "min-w-0 flex-1 bg-transparent px-3 text-center tabular-nums outline-none",
  decrement: "grid shrink-0 cursor-pointer place-items-center text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3.5 border-e border-input",
  increment: "grid shrink-0 cursor-pointer place-items-center text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3.5 border-s border-input",
  stepSize: {
    sm: "w-8",
    md: "w-9",
    lg: "w-10",
  },
} as const;
// @end

const props = withDefaults(
  defineProps<{ label?: string; size?: keyof typeof classes.size; defaultValue?: number; min?: number; max?: number; step?: number; formatOptions?: Intl.NumberFormatOptions; disabled?: boolean; invalid?: boolean; name?: string; ariaLabel?: string; class?: string }>(),
  { size: "md" },
);
const value = defineModel<number | undefined>({ default: undefined });
const emit = defineEmits<{ valueChange: [value: number] }>();

const text = (n?: number) => (n === undefined || Number.isNaN(n) ? undefined : String(n));
const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({
  id, dir: dir.value,
  value: text(value.value),
  defaultValue: text(props.defaultValue),
  min: props.min,
  max: props.max,
  step: props.step,
  formatOptions: props.formatOptions,
  disabled: props.disabled,
  invalid: props.invalid,
  name: props.name,
  onValueChange: (d: { valueAsNumber: number }) => {
    value.value = d.valueAsNumber;
    emit("valueChange", d.valueAsNumber);
  },
})));
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!-- <NumberInput v-model="seats" label="Seats" :min="1" :max="20" /> -->
<template>
  <div v-bind="api.getRootProps()" data-midone="number-input" :class="cn(classes.root, props.class)">
    <label v-if="label" v-bind="api.getLabelProps()" :class="classes.label">{{ label }}</label>
    <div v-bind="api.getControlProps()" :class="cn(classes.control, classes.size[props.size])">
      <button v-bind="api.getDecrementTriggerProps()" :class="cn(classes.decrement, classes.stepSize[props.size])">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14" /></svg>
      </button>
      <input v-bind="api.getInputProps()" :aria-label="label ? undefined : ariaLabel" :class="classes.input" />
      <button v-bind="api.getIncrementTriggerProps()" :class="cn(classes.increment, classes.stepSize[props.size])">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
      </button>
    </div>
  </div>
</template>
