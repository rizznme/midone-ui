<script setup lang="ts">
import * as zag from "@zag-js/rating-group";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes rating (written by npm run sync from spec/rating.js: change them there)
const classes = {
  root: "grid gap-1.5",
  label: "text-sm font-medium",
  control: "flex items-center gap-0.5",
  item: "group/star relative grid cursor-pointer place-items-center rounded-item text-foreground/15 outline-none transition-[scale] duration-150 ease-spring hover:scale-115 focus-visible:ring-3 focus-visible:ring-ring data-readonly:cursor-default data-readonly:hover:scale-100 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  size: {
    sm: "[&_svg]:size-4",
    md: "[&_svg]:size-5",
    lg: "[&_svg]:size-6",
  },
  star: "fill-current",
  lit: "absolute inset-0 m-auto fill-current text-warning opacity-0 transition-opacity duration-150 group-data-highlighted/star:opacity-100 group-data-half/star:[clip-path:inset(0_50%_0_0)] rtl:group-data-half/star:[clip-path:inset(0_0_0_50%)]",
} as const;
// @end

const STAR = "M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95z";
const props = withDefaults(
  defineProps<{ label?: string; count?: number; size?: keyof typeof classes.size; defaultValue?: number; allowHalf?: boolean; readOnly?: boolean; disabled?: boolean; name?: string; class?: string }>(),
  { count: 5, size: "md" },
);
const value = defineModel<number | undefined>({ default: undefined });
const emit = defineEmits<{ valueChange: [value: number] }>();

const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({
  id, dir: dir.value,
  count: props.count,
  value: value.value,
  defaultValue: props.defaultValue,
  allowHalf: props.allowHalf,
  readOnly: props.readOnly,
  disabled: props.disabled,
  name: props.name,
  onValueChange: (d: { value: number }) => {
    value.value = d.value;
    emit("valueChange", d.value);
  },
})));
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!-- <Rating v-model="score" label="How was it?" />   <Rating :model-value="4.5" allow-half read-only size="sm" /> -->
<template>
  <div v-bind="api.getRootProps()" data-midone="rating" :class="cn(classes.root, props.class)">
    <label v-if="label" v-bind="api.getLabelProps()" :class="classes.label">{{ label }}</label>
    <div v-bind="api.getControlProps()" :class="classes.control">
      <span v-for="index in api.items" :key="index" v-bind="api.getItemProps({ index })" :class="cn(classes.item, classes.size[props.size])">
        <svg viewBox="0 0 24 24" aria-hidden="true" :class="classes.star"><path :d="STAR" /></svg>
        <svg viewBox="0 0 24 24" aria-hidden="true" :class="classes.lit"><path :d="STAR" /></svg>
      </span>
    </div>
    <input v-bind="api.getHiddenInputProps()" />
  </div>
</template>
