<script setup lang="ts">
import * as zag from "@zag-js/hover-card";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes hover-card (written by npm run sync from spec/hover-card.js: change them there)
const classes = {
  positioner: "z-50",
  content: "w-72 p-4 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  arrow: "[--arrow-size:10px] [--arrow-background:var(--color-popover)]",
  tip: "border-s border-t border-border",
} as const;
// @end

const props = withDefaults(defineProps<{ placement?: "top" | "bottom" | "left" | "right"; openDelay?: number; class?: string }>(), { placement: "bottom", openDelay: 500 });
const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({ id, dir: dir.value, openDelay: props.openDelay, closeDelay: 200, positioning: { placement: props.placement, strategy: "fixed" as const } })));
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!-- <HoverCard><template #trigger="{ props }"><a v-bind="props" href="/people/amara">Amara</a></template><PersonSummary id="amara" /></HoverCard> -->
<template>
  <slot name="trigger" :props="api.getTriggerProps()" />
  <div v-bind="api.getPositionerProps()" :class="classes.positioner">
    <div v-bind="api.getContentProps()" data-midone="hover-card" :class="cn(classes.content, props.class)">
      <div v-bind="api.getArrowProps()" :class="classes.arrow"><div v-bind="api.getArrowTipProps()" :class="classes.tip" /></div>
      <slot />
    </div>
  </div>
</template>
