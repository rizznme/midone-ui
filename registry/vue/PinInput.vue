<script setup lang="ts">
import * as zag from "@zag-js/pin-input";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes pin-input (written by npm run sync from spec/pin-input.js: change them there)
const classes = {
  root: "grid gap-1.5",
  label: "text-sm font-medium",
  control: "flex items-center gap-2",
  input: "rounded-control border border-input bg-card text-center font-medium tabular-nums shadow-control transition-[box-shadow,border-color] duration-150 ease-out outline-none placeholder:text-muted-foreground/60 focus-visible:ring-3 focus-visible:ring-ring data-complete:border-primary/60 data-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-50",
  size: {
    sm: "size-8 text-sm",
    md: "size-9 text-base",
    lg: "size-11 text-lg",
  },
} as const;
// @end

const props = withDefaults(
  defineProps<{ label?: string; length?: number; size?: keyof typeof classes.size; defaultValue?: string; type?: "numeric" | "alphanumeric" | "alphabetic"; mask?: boolean; otp?: boolean; disabled?: boolean; invalid?: boolean; name?: string; class?: string }>(),
  { length: 6, size: "md", type: "numeric" },
);
const value = defineModel<string | undefined>({ default: undefined });
const emit = defineEmits<{ valueChange: [value: string]; complete: [value: string] }>();

const split = (s?: string) => (s === undefined ? undefined : s.split("").slice(0, 32));
const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({
  id, dir: dir.value,
  count: props.length,
  value: split(value.value),
  defaultValue: split(props.defaultValue),
  type: props.type,
  mask: props.mask,
  otp: props.otp,
  disabled: props.disabled,
  invalid: props.invalid,
  name: props.name,
  placeholder: "",
  onValueChange: (d: { valueAsString: string }) => {
    value.value = d.valueAsString;
    emit("valueChange", d.valueAsString);
  },
  onValueComplete: (d: { valueAsString: string }) => emit("complete", d.valueAsString),
})));
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!-- <PinInput v-model="code" label="Sign-in code" otp @complete="verify" /> -->
<template>
  <div v-bind="api.getRootProps()" data-midone="pin-input" :class="cn(classes.root, props.class)">
    <label v-if="label" v-bind="api.getLabelProps()" :class="classes.label">{{ label }}</label>
    <div v-bind="api.getControlProps()" :class="classes.control">
      <input v-for="index in api.items" :key="index" v-bind="api.getInputProps({ index })" :class="cn(classes.input, classes.size[props.size])" />
    </div>
    <input v-bind="api.getHiddenInputProps()" />
  </div>
</template>
