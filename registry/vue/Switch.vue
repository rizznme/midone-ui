<script setup lang="ts">
import * as zag from "@zag-js/switch";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

// @midone-classes switch (written by npm run sync from spec/switch.js: change them there)
const classes = {
  root: "inline-flex items-center gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
  control: "relative block shrink-0 rounded-full border border-foreground/10 bg-foreground/5 transition dark:bg-foreground/10 data-[state=checked]:bg-foreground/30 data-focus-visible:ring-3 data-focus-visible:ring-foreground/15",
  size: {
    sm: "h-5 w-10",
    md: "h-6 w-12",
  },
  thumb: "absolute inset-y-0 start-0 block w-1/2 transition-all data-[state=checked]:start-1/2 before:absolute before:inset-0.5 before:rounded-full before:bg-background before:shadow-md dark:before:bg-foreground/40",
  label: "select-none",
} as const;
// @end

const props = withDefaults(
  defineProps<{ label?: string; size?: keyof typeof classes.size; defaultChecked?: boolean; disabled?: boolean; name?: string; class?: string }>(),
  { size: "md" },
);
const checked = defineModel<boolean>("checked", { default: undefined });
const emit = defineEmits<{ checkedChange: [checked: boolean] }>();

const id = useId()!;
const service = useMachine(zag.machine, () => ({
  id,
  checked: checked.value,
  defaultChecked: props.defaultChecked,
  disabled: props.disabled,
  name: props.name,
  onCheckedChange: (details: { checked: boolean }) => {
    checked.value = details.checked;
    emit("checkedChange", details.checked);
  },
}));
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
