<script setup lang="ts">
import * as zag from "@zag-js/menu";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId, watch } from "vue";
import { cn } from "./cn";
import { menuState, type MenuItem } from "./menu";
import MenuPopup from "./MenuPopup.vue";

import { useDir } from "./dir";
// @midone-classes context-menu (written by npm run sync from spec/context-menu.js: change them there)
const classes = {
  trigger: "[-webkit-touch-callout:none]",
} as const;
// @end

const props = withDefaults(
  defineProps<{
    items: MenuItem[];
    /** Where it opens from the pointer: "bottom-start", or "top" above it (a dock's menu). */
    placement?: "bottom-start" | "top" | "top-start" | "right-start";
    /** Off: the browser's own menu shows instead. */
    disabled?: boolean;
    /** Classes for the area. */
    triggerClass?: string;
    class?: string;
  }>(),
  { placement: "bottom-start" },
);
const emit = defineEmits<{ select: [value: string] }>();
const checked = defineModel<string[]>("checked", { default: () => [] });
const picked = defineModel<Record<string, string>>("picked", { default: () => ({}) });
const open = defineModel<boolean | undefined>("open", { default: undefined });

const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({ id, dir: dir.value, open: open.value, onOpenChange: (d: { open: boolean }) => (open.value = d.open), positioning: { strategy: "fixed" as const, placement: props.placement, gutter: 4 }, onSelect: (d: { value: string }) => emit("select", d.value) })));
const api = computed(() => zag.connect(service, normalizeProps));
const state = computed(() => menuState(checked, picked, (value) => emit("select", value)));
watch(() => props.disabled, (off) => off && api.value.setOpen(false));
// The area's props: a right click inside it that a menu nearer the pointer answered is left alone.
const triggerProps = computed(() => {
  if (props.disabled) return { "data-midone": "context-menu", class: cn(classes.trigger, props.triggerClass) };
  const own = api.value.getContextTriggerProps() as Record<string, unknown> & { onContextmenu?: (event: MouseEvent) => void };
  return { ...own, onContextmenu: (event: MouseEvent) => !event.defaultPrevented && own.onContextmenu?.(event), "data-midone": "context-menu", class: cn(classes.trigger, props.triggerClass) };
});
</script>

<!--
  <ContextMenu :items="[{ value: 'rename', label: 'Rename' }]" @select="run">
    <template #trigger="{ props }"><div v-bind="props">...</div></template>
  </ContextMenu>
-->
<template>
  <slot name="trigger" :props="triggerProps" />
  <MenuPopup :api="api" :service="service" :items="items" :state="state" :class="props.class" />
</template>
