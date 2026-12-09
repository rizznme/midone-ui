<script setup lang="ts">
import * as zag from "@zag-js/accordion";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

// @midone-classes accordion (written by npm run sync from spec/accordion.js: change them there)
const classes = {
  root: {
    default: "flex flex-col",
    boxed: "flex flex-col gap-3",
  },
  item: {
    default: "border-b border-foreground/10 last:border-b-transparent",
    boxed: "rounded-xl border border-foreground/10 bg-background bg-linear-to-b from-transparent to-foreground/3 px-4 shadow-md/5 dark:to-foreground/5",
  },
  trigger: "flex w-full cursor-pointer items-center gap-2 rounded-md py-4 text-start font-medium outline-none hover:underline focus-visible:ring-3 focus-visible:ring-foreground/15 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  indicator: "ms-auto flex opacity-70 transition [&>svg]:size-4 data-[state=open]:rotate-180",
  content: "pb-4 opacity-80 data-[state=open]:animate-in data-[state=open]:fade-in-0",
} as const;
// @end

export type AccordionItem = { value: string; title: string; disabled?: boolean };
const props = withDefaults(
  defineProps<{ items: AccordionItem[]; variant?: "default" | "boxed"; multiple?: boolean; collapsible?: boolean; defaultValue?: string[]; class?: string }>(),
  { variant: "default", collapsible: true },
);
const value = defineModel<string[]>({ default: undefined });
const emit = defineEmits<{ valueChange: [value: string[]] }>();
const id = useId()!;
const service = useMachine(zag.machine, () => ({
  id,
  multiple: props.multiple,
  collapsible: props.collapsible,
  value: value.value,
  defaultValue: props.defaultValue,
  onValueChange: (d: { value: string[] }) => { value.value = d.value; emit("valueChange", d.value); },
}));
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!-- <Accordion :items="[{ value: 'shipping', title: 'How long does shipping take?' }]"><template #shipping>Two to four days.</template></Accordion> -->
<template>
  <div v-bind="api.getRootProps()" data-midone="accordion" :class="cn(classes.root[variant], props.class)">
    <div v-for="item in items" :key="item.value" v-bind="api.getItemProps({ value: item.value, disabled: item.disabled })" :class="classes.item[variant]">
      <button v-bind="api.getItemTriggerProps({ value: item.value, disabled: item.disabled })" :class="classes.trigger">
        {{ item.title }}
        <span v-bind="api.getItemIndicatorProps({ value: item.value, disabled: item.disabled })" :class="classes.indicator">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>
        </span>
      </button>
      <div v-bind="api.getItemContentProps({ value: item.value, disabled: item.disabled })" :class="classes.content"><slot :name="item.value" /></div>
    </div>
  </div>
</template>
