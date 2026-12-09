<script setup lang="ts">
import * as zag from "@zag-js/menu";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

// @midone-classes menu (written by npm run sync from spec/menu.js: change them there)
const classes = {
  positioner: "z-50",
  content: "min-w-48 rounded-2xl border border-foreground/10 bg-background p-1.5 shadow-xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
  item: "flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 outline-none select-none data-highlighted:bg-foreground/5 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  shortcut: "ms-auto ps-4 text-xs opacity-50",
  separator: "my-1.5 border-foreground/10",
} as const;
// @end

export type MenuItem = { value: string; label: string; shortcut?: string; disabled?: boolean } | { type: "separator" };
const props = defineProps<{ items: MenuItem[]; class?: string }>();
const emit = defineEmits<{ select: [value: string] }>();

const id = useId()!;
const service = useMachine(zag.machine, () => ({ id, onSelect: (details: { value: string }) => emit("select", details.value) }));
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!--
  <Menu :items="[{ value: 'edit', label: 'Edit' }, { type: 'separator' }, { value: 'delete', label: 'Delete' }]" @select="run">
    <template #trigger="{ props }"><Button v-bind="props">Actions</Button></template>
  </Menu>
-->
<template>
  <slot name="trigger" :props="api.getTriggerProps()" />
  <div v-bind="api.getPositionerProps()" :class="classes.positioner">
    <div v-bind="api.getContentProps()" data-midone="menu" :class="cn(classes.content, props.class)">
      <template v-for="(item, i) in items" :key="'type' in item ? i : item.value">
        <hr v-if="'type' in item" v-bind="api.getSeparatorProps()" :class="classes.separator" />
        <div v-else v-bind="api.getItemProps({ value: item.value, disabled: item.disabled })" :class="classes.item">
          {{ item.label }}<span v-if="item.shortcut" :class="classes.shortcut">{{ item.shortcut }}</span>
        </div>
      </template>
    </div>
  </div>
</template>
