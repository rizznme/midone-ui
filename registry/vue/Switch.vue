<script setup lang="ts">
import * as zag from "@zag-js/switch";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes switch (written by npm run sync from spec/switch.js: change them there)
const classes = {
  root: "group/switch inline-flex items-center gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
  control: "relative block shrink-0 rounded-full border border-input bg-muted transition-[background-color,border-color,box-shadow] duration-200 ease-out data-[state=checked]:border-primary data-[state=checked]:bg-primary data-focus-visible:ring-3 data-focus-visible:ring-ring",
  size: {
    sm: "h-4 w-7",
    md: "h-5 w-9",
  },
  thumb: "absolute inset-y-0 start-0 block w-1/2 transition-[inset-inline-start] duration-300 ease-spring data-[state=checked]:start-1/2 before:absolute before:inset-0.5 before:rounded-full before:transition-[scale,background-color] before:duration-150 before:ease-out group-active/switch:before:scale-x-[1.18] before:bg-card before:shadow-control dark:not-data-[state=checked]:before:bg-foreground data-[state=checked]:before:bg-primary-foreground",
  label: "select-none",
} as const;
// @end

const props = withDefaults(
  defineProps<{ label?: string; size?: keyof typeof classes.size; defaultChecked?: boolean; disabled?: boolean; name?: string; class?: string }>(),
  { size: "md" },
);
const checked = defineModel<boolean | undefined>("checked", { default: undefined });
const emit = defineEmits<{ checkedChange: [checked: boolean] }>();

const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({
  id, dir: dir.value,
  checked: checked.value,
  defaultChecked: props.defaultChecked,
  disabled: props.disabled,
  name: props.name,
  onCheckedChange: (details: { checked: boolean }) => {
    checked.value = details.checked;
    emit("checkedChange", details.checked);
  },
})));
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!-- <Switch v-model:checked="autopilot" label="Autopilot" /> -->
<template>
  <label v-bind="api.getRootProps()" data-midone="switch" :class="cn(classes.root, props.class)">
    <input v-bind="api.getHiddenInputProps()" />
    <span v-bind="api.getControlProps()" :class="cn(classes.control, classes.size[props.size])">
      <span v-bind="api.getThumbProps()" :class="classes.thumb" />
    </span>
    <span v-if="label" v-bind="api.getLabelProps()" :class="classes.label">{{ label }}</span>
  </label>
</template>
