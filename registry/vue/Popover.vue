<script setup lang="ts">
import * as zag from "@zag-js/popover";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes popover (written by npm run sync from spec/popover.js: change them there)
const classes = {
  popover: {
    positioner: "z-50",
    content: "w-72 p-4 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
    arrow: "[--arrow-size:10px] [--arrow-background:var(--color-popover)]",
    tip: "border-s border-t border-border",
    title: "text-base font-medium",
    description: "mt-1 text-muted-foreground",
    body: "mt-3",
  },
  tooltip: {
    positioner: "z-50",
    content: "max-w-xs rounded-control border border-border bg-popover text-foreground px-3 py-1.5 text-xs shadow-popup origin-(--transform-origin) transition-[opacity,scale,display] duration-100 ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:opacity-0",
    arrow: "[--arrow-size:10px] [--arrow-background:var(--color-popover)]",
    tip: "border-s border-t border-border",
  },
} as const;
// @end

const props = withDefaults(
  defineProps<{ title?: string; description?: string; placement?: "top" | "bottom" | "left" | "right" | "bottom-start" | "bottom-end" | "top-start" | "top-end"; class?: string }>(),
  { placement: "bottom" },
);
const open = defineModel<boolean | undefined>("open", { default: undefined });
const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({ id, dir: dir.value, open: open.value, positioning: { placement: props.placement, strategy: "fixed" as const }, onOpenChange: (d: { open: boolean }) => (open.value = d.open) })));
const api = computed(() => zag.connect(service, normalizeProps));
const c = classes.popover;
const close = () => api.value.setOpen(false);
</script>

<!-- <Popover title="Share this store"><template #trigger="{ props }"><Button v-bind="props">Share</Button></template>...</Popover> -->
<template>
  <slot name="trigger" :props="api.getTriggerProps()" />
  <div v-bind="api.getPositionerProps()" :class="c.positioner">
    <div v-bind="api.getContentProps()" data-midone="popover" :class="cn(c.content, props.class)">
      <div v-bind="api.getArrowProps()" :class="c.arrow"><div v-bind="api.getArrowTipProps()" :class="c.tip" /></div>
      <div v-if="title" v-bind="api.getTitleProps()" :class="c.title">{{ title }}</div>
      <div v-if="description" v-bind="api.getDescriptionProps()" :class="c.description">{{ description }}</div>
      <div v-if="$slots.default" :class="title || description ? c.body : undefined"><slot :close="close" /></div>
    </div>
  </div>
</template>
