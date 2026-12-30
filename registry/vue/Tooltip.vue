<script setup lang="ts">
import * as zag from "@zag-js/tooltip";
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

const props = withDefaults(defineProps<{ content: string; placement?: "top" | "bottom" | "left" | "right"; openDelay?: number; class?: string }>(), { placement: "top", openDelay: 300 });
const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({ id, dir: dir.value, openDelay: props.openDelay, closeDelay: 100, positioning: { placement: props.placement, strategy: "fixed" as const } })));
const api = computed(() => zag.connect(service, normalizeProps));
const c = classes.tooltip;
</script>

<!-- <Tooltip content="Saves without closing"><template #trigger="{ props }"><Button v-bind="props">Save</Button></template></Tooltip> -->
<template>
  <slot name="trigger" :props="api.getTriggerProps()" />
  <div v-bind="api.getPositionerProps()" :class="c.positioner">
    <div v-bind="api.getContentProps()" data-midone="tooltip" :class="cn(c.content, props.class)">
      <div v-bind="api.getArrowProps()" :class="c.arrow"><div v-bind="api.getArrowTipProps()" :class="c.tip" /></div>
      {{ content }}
    </div>
  </div>
</template>
