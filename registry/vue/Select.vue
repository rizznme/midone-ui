<script setup lang="ts">
import * as zag from "@zag-js/select";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes select (written by npm run sync from spec/select.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-2",
  label: "font-medium",
  control: "relative",
  trigger: "flex w-full cursor-pointer items-center gap-2 rounded-control border border-input bg-card px-3 text-start shadow-control transition-shadow outline-none focus-visible:ring-3 focus-visible:ring-ring data-placeholder-shown:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50",
  size: {
    sm: "h-8 text-xs",
    md: "h-9 text-sm",
    lg: "h-10 text-base",
    xl: "h-12 text-lg",
  },
  valueText: "flex-1 truncate",
  indicator: "flex shrink-0 text-muted-foreground transition-[rotate] duration-200 ease-out data-[state=open]:rotate-180 [&>svg]:size-4",
  positioner: "z-50",
  content: "max-h-72 min-w-(--reference-width) overflow-y-auto p-1.5 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  item: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
  itemText: "flex-1",
  itemIndicator: "flex text-primary [&>svg]:size-3.5",
} as const;
// @end

export type SelectItem = { value: string; label: string; disabled?: boolean };
const props = withDefaults(
  defineProps<{ items: SelectItem[]; label?: string; /** The name when there is no visible label of its own (its label sits beside it, in a settings row). */ ariaLabel?: string; placeholder?: string; defaultValue?: string | null; name?: string; disabled?: boolean; size?: keyof typeof classes.size; class?: string }>(),
  { placeholder: "Select", size: "md" },
);
const value = defineModel<string | null>();
const emit = defineEmits<{ valueChange: [value: string | null] }>();

const id = useId()!;
const dir = useDir();
const collection = computed(() => zag.collection({ items: props.items }));
const service = useMachine(zag.machine, computed(() => ({
  id, dir: dir.value,
  // Fixed, so a list opened inside a scrolling dialog or sheet isn't cut off by it.
  positioning: { strategy: "fixed" as const },
  collection: collection.value,
  value: value.value === undefined ? undefined : value.value === null ? [] : [value.value],
  defaultValue: props.defaultValue ? [props.defaultValue] : undefined,
  name: props.name,
  disabled: props.disabled,
  onValueChange: (details: { value: string[] }) => {
    value.value = details.value[0] ?? null;
    emit("valueChange", details.value[0] ?? null);
  },
})));
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!-- <Select v-model="plan" label="Plan" placeholder="Pick a plan" :items="[{ value: 'monthly', label: 'Monthly' }]" /> -->
<template>
  <div v-bind="api.getRootProps()" data-midone="select" :class="cn(classes.root, props.class)">
    <label v-if="label" v-bind="api.getLabelProps()" :class="classes.label">{{ label }}</label>
    <div v-bind="api.getControlProps()" :class="classes.control">
      <button v-bind="api.getTriggerProps()" :aria-label="label ? undefined : props.ariaLabel" :class="cn(classes.trigger, classes.size[props.size])">
        <span v-bind="api.getValueTextProps()" :class="classes.valueText">{{ api.valueAsString || placeholder }}</span>
        <span v-bind="api.getIndicatorProps()" :class="classes.indicator">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>
        </span>
      </button>
    </div>
    <div v-bind="api.getPositionerProps()" :class="classes.positioner">
      <div v-bind="api.getContentProps()" :class="classes.content">
        <div v-for="item in items" :key="item.value" v-bind="api.getItemProps({ item })" :class="classes.item">
          <span v-bind="api.getItemTextProps({ item })" :class="classes.itemText">{{ item.label }}</span>
          <span v-bind="api.getItemIndicatorProps({ item })" :class="classes.itemIndicator">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
          </span>
        </div>
      </div>
    </div>
    <select v-bind="api.getHiddenSelectProps()">
      <option v-for="item in items" :key="item.value" :value="item.value">{{ item.label }}</option>
    </select>
  </div>
</template>
