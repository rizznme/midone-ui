<script setup lang="ts">
import * as zag from "@zag-js/combobox";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, ref, useId } from "vue";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes combobox (written by npm run sync from spec/combobox.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-2",
  label: "font-medium",
  control: "relative",
  input: "flex w-full min-w-0 rounded-control border border-input bg-card px-3 shadow-control transition-[box-shadow,border-color] duration-150 ease-out outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring aria-invalid:border-danger aria-invalid:ring-danger/20 disabled:cursor-not-allowed disabled:opacity-50 file:me-3 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground pe-10",
  size: {
    sm: "h-8 text-xs",
    md: "h-9 text-sm",
    lg: "h-10 text-base",
    xl: "h-12 text-lg",
  },
  trigger: "absolute inset-y-0 end-1.5 my-auto size-7 flex cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4 [&>svg]:transition-[rotate] [&>svg]:duration-200 [&>svg]:ease-out data-[state=open]:[&>svg]:rotate-180",
  positioner: "z-50",
  content: "max-h-72 min-w-(--reference-width) overflow-y-auto p-1.5 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  item: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
  itemText: "flex-1",
  itemIndicator: "flex text-primary [&>svg]:size-3.5",
  empty: "px-2.5 py-1.5 text-muted-foreground",
} as const;
// @end

export type ComboboxItem = { value: string; label: string; disabled?: boolean };
const props = withDefaults(
  defineProps<{ items: ComboboxItem[]; label?: string; placeholder?: string; defaultValue?: string | null; name?: string; size?: keyof typeof classes.size; empty?: string; class?: string }>(),
  { size: "md", empty: "Nothing matches." },
);
const value = defineModel<string | null>();
const match = (text: string) => props.items.filter((i) => i.label.toLowerCase().includes(text.trim().toLowerCase()));
const shown = ref(props.items);
const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({
  id, dir: dir.value,
  // Fixed, so a list opened inside a scrolling dialog or sheet isn't cut off by it.
  positioning: { strategy: "fixed" as const },
  collection: zag.collection({ items: shown.value }),
  placeholder: props.placeholder,
  value: value.value === undefined ? undefined : value.value === null ? [] : [value.value],
  defaultValue: props.defaultValue ? [props.defaultValue] : undefined,
  defaultInputValue: props.items.find((i) => i.value === (value.value ?? props.defaultValue))?.label,
  openOnClick: true,
  onOpenChange: () => (shown.value = props.items),
  onInputValueChange: (d: zag.InputValueChangeDetails) => (shown.value = d.reason === "input-change" ? match(d.inputValue) : props.items),
  onValueChange: (d: { value: string[] }) => (value.value = d.value[0] ?? null),
})));
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!-- <Combobox v-model="city" label="City" placeholder="Search a city" :items="cities" name="city" /> -->
<template>
  <div v-bind="api.getRootProps()" data-midone="combobox" :class="cn(classes.root, props.class)">
    <label v-if="label" v-bind="api.getLabelProps()" :class="classes.label">{{ label }}</label>
    <div v-bind="api.getControlProps()" :class="classes.control">
      <input v-bind="api.getInputProps()" :class="cn(classes.input, classes.size[props.size])" />
      <button v-bind="api.getTriggerProps()" :class="classes.trigger">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>
      </button>
    </div>
    <div v-bind="api.getPositionerProps()" :class="classes.positioner">
      <div v-bind="api.getContentProps()" :class="classes.content">
        <div v-if="shown.length === 0" :class="classes.empty">{{ empty }}</div>
        <div v-for="item in shown" :key="item.value" v-bind="api.getItemProps({ item })" :class="classes.item">
          <span v-bind="api.getItemTextProps({ item })" :class="classes.itemText">{{ item.label }}</span>
          <span v-bind="api.getItemIndicatorProps({ item })" :class="classes.itemIndicator">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
          </span>
        </div>
      </div>
    </div>
    <input v-if="name" type="hidden" :name="name" :value="api.value[0] ?? ''" />
  </div>
</template>
