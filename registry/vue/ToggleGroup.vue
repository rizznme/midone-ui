<script setup lang="ts">
import * as zag from "@zag-js/toggle-group";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes toggle-group (written by npm run sync from spec/toggle-group.js: change them there)
const classes = {
  root: "inline-flex items-center gap-0.5 rounded-control bg-muted p-0.5 data-disabled:opacity-50",
  item: "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-item font-medium whitespace-nowrap text-muted-foreground outline-none transition-[color,background-color,box-shadow] duration-150 ease-out hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring data-[state=on]:bg-card data-[state=on]:text-foreground data-[state=on]:shadow-control disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-3.5 [&_svg]:shrink-0",
  size: {
    sm: "h-6 px-2 text-xs",
    md: "h-7 px-3 text-sm",
    lg: "h-8 px-3.5 text-sm",
  },
} as const;
// @end

export type ToggleItem = { value: string; label: string; disabled?: boolean; ariaLabel?: string };
const props = withDefaults(defineProps<{ items: ToggleItem[]; size?: keyof typeof classes.size; defaultValue?: string[]; multiple?: boolean; disabled?: boolean; class?: string }>(), { size: "md" });
const value = defineModel<string[] | undefined>({ default: undefined });
const emit = defineEmits<{ valueChange: [value: string[]] }>();

const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({
  id, dir: dir.value,
  value: value.value,
  defaultValue: props.defaultValue,
  multiple: props.multiple,
  disabled: props.disabled,
  deselectable: !!props.multiple,
  onValueChange: (d: { value: string[] }) => {
    value.value = d.value;
    emit("valueChange", d.value);
  },
})));
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!-- <ToggleGroup v-model="view" aria-label="View" :items="[{ value: 'list', label: 'List' }, { value: 'grid', label: 'Grid' }]" /> -->
<template>
  <div v-bind="api.getRootProps()" data-midone="toggle-group" :class="cn(classes.root, props.class)">
    <button v-for="item in items" :key="item.value" v-bind="api.getItemProps({ value: item.value, disabled: item.disabled })" :aria-label="item.ariaLabel" :class="cn(classes.item, classes.size[props.size])">
      <slot name="item" :item="item">{{ item.label }}</slot>
    </button>
  </div>
</template>
