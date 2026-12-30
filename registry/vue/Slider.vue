<script setup lang="ts">
import * as zag from "@zag-js/slider";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes slider (written by npm run sync from spec/slider.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-3 data-disabled:opacity-50",
  head: "flex items-center justify-between text-xs",
  label: "font-medium",
  valueText: "text-muted-foreground tabular-nums",
  control: "relative flex h-4 items-center",
  track: "relative h-1 w-full overflow-hidden rounded-full bg-muted",
  range: "absolute h-full rounded-full bg-primary",
  thumb: "size-3.5 cursor-grab rounded-full border-2 border-primary bg-card shadow-control outline-none transition-[scale,box-shadow] duration-150 ease-out hover:scale-110 data-dragging:scale-125 data-dragging:cursor-grabbing data-focus-visible:ring-3 data-focus-visible:ring-ring",
} as const;
// @end

type Value = number | number[];
const props = withDefaults(
  defineProps<{ label?: string; defaultValue?: Value; min?: number; max?: number; step?: number; showValue?: boolean; name?: string; disabled?: boolean; class?: string }>(),
  { min: 0, max: 100, step: 1, showValue: true },
);
const model = defineModel<Value>();
const list = (v?: Value) => (v === undefined ? undefined : Array.isArray(v) ? v : [v]);
const single = !Array.isArray(model.value ?? props.defaultValue);
const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({
  id, dir: dir.value,
  value: list(model.value),
  defaultValue: list(props.defaultValue) ?? [props.min],
  min: props.min,
  max: props.max,
  step: props.step,
  name: props.name,
  disabled: props.disabled,
  onValueChange: (d: { value: number[] }) => (model.value = single ? d.value[0] : d.value),
})));
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!-- <Slider v-model="volume" label="Volume" />  ·  <Slider :default-value="[20, 80]" label="Price" /> -->
<template>
  <div v-bind="api.getRootProps()" data-midone="slider" :class="cn(classes.root, props.class)">
    <div v-if="label || showValue" :class="classes.head">
      <label v-if="label" v-bind="api.getLabelProps()" :class="classes.label">{{ label }}</label>
      <output v-if="showValue" v-bind="api.getValueTextProps()" :class="classes.valueText">{{ api.value.join("–") }}</output>
    </div>
    <div v-bind="api.getControlProps()" :class="classes.control">
      <div v-bind="api.getTrackProps()" :class="classes.track"><div v-bind="api.getRangeProps()" :class="classes.range" /></div>
      <div v-for="(_, index) in api.value" :key="index" v-bind="api.getThumbProps({ index })" :class="classes.thumb"><input v-bind="api.getHiddenInputProps({ index })" /></div>
    </div>
  </div>
</template>
