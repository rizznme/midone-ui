<script setup lang="ts">
import * as zag from "@zag-js/menu";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, ref, useId, type Component } from "vue";
import { cn } from "./cn";

// @midone-classes menu (written by npm run sync from spec/menu.js: change them there)
const classes = {
  positioner: "z-50",
  content: "min-w-48 p-1.5 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  item: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
  shortcut: "ms-auto ps-4 text-xs text-muted-foreground",
  icon: "flex size-4 shrink-0 items-center justify-center text-muted-foreground [&>svg]:size-4",
  header: "mb-1.5 border-b border-border px-2.5 pt-1.5 pb-2.5",
  separator: "my-1.5 border-border",
  check: "flex size-4 shrink-0 items-center justify-center rounded-[5px] border border-input bg-card text-primary-foreground in-data-[state=checked]:border-primary in-data-[state=checked]:bg-primary [&_svg]:size-3",
} as const;
// @end

// icon: a component drawn before the label, e.g. :icon="User" from @lucide/vue.
export type MenuItem = { value: string; label: string; shortcut?: string; icon?: Component; disabled?: boolean; type?: "checkbox" } | { type: "separator" };
const props = defineProps<{ items: MenuItem[]; class?: string }>();
const emit = defineEmits<{ select: [value: string] }>();
// The ticked checkbox items (their values): v-model:checked, or kept here.
const checkedModel = defineModel<string[]>("checked");
const own = ref<string[]>([]);
const ticked = computed(() => checkedModel.value ?? own.value);
const tick = (value: string, on: boolean) => {
  const next = on ? [...ticked.value, value] : ticked.value.filter((v) => v !== value);
  own.value = next;
  checkedModel.value = next;
};

const id = useId()!;
const service = useMachine(zag.machine, computed(() => ({ id, positioning: { strategy: "fixed" }, onSelect: (details: { value: string }) => emit("select", details.value) })));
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
      <div v-if="$slots.header" :class="classes.header"><slot name="header" /></div>
      <template v-for="(item, i) in items" :key="item.type === 'separator' ? i : item.value">
        <hr v-if="item.type === 'separator'" v-bind="api.getSeparatorProps()" :class="classes.separator" />
        <div
          v-else-if="item.type === 'checkbox'"
          v-bind="api.getOptionItemProps({ type: 'checkbox', value: item.value, disabled: item.disabled, closeOnSelect: false, checked: ticked.includes(item.value), onCheckedChange: (on: boolean) => tick(item.value, on) })"
          :class="classes.item"
        >
          <span :class="classes.check">
            <span v-bind="api.getItemIndicatorProps({ value: item.value, checked: ticked.includes(item.value) })"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>
          </span>
          {{ item.label }}
        </div>
        <div v-else v-bind="api.getItemProps({ value: item.value, disabled: item.disabled })" :class="classes.item">
          <span v-if="item.icon" :class="classes.icon"><component :is="item.icon" /></span>{{ item.label }}<span v-if="item.shortcut" :class="classes.shortcut">{{ item.shortcut }}</span>
        </div>
      </template>
    </div>
  </div>
</template>
