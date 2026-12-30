<script setup lang="ts">
import * as zag from "@zag-js/menu";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { menuState, type MenuItem } from "./menu";
import MenuPopup from "./MenuPopup.vue";

import { useDir } from "./dir";
export type { MenuItem } from "./menu";

const props = withDefaults(defineProps<{ items: MenuItem[]; placement?: "bottom-start" | "bottom-end" | "bottom" | "top-start" | "top-end" | "top" | "right-start" | "left-start"; class?: string }>(), { placement: "bottom-start" });
const emit = defineEmits<{ select: [value: string] }>();
// The ticked checkbox items (v-model:checked), the picked radio item of each name (v-model:picked),
// and open from code (v-model:open); each kept here when not bound.
const checked = defineModel<string[]>("checked", { default: () => [] });
const picked = defineModel<Record<string, string>>("picked", { default: () => ({}) });
const open = defineModel<boolean | undefined>("open", { default: undefined });

const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({ id, dir: dir.value, open: open.value, onOpenChange: (d: { open: boolean }) => (open.value = d.open), positioning: { strategy: "fixed" as const, placement: props.placement }, onSelect: (d: { value: string }) => emit("select", d.value) })));
const api = computed(() => zag.connect(service, normalizeProps));
const state = computed(() => menuState(checked, picked, (value) => emit("select", value)));
</script>

<!--
  <Menu :items="[{ value: 'edit', label: 'Edit' }, { type: 'separator' }, { value: 'delete', label: 'Delete' }]" @select="run">
    <template #trigger="{ props }"><Button v-bind="props">Actions</Button></template>
  </Menu>
-->
<template>
  <slot name="trigger" :props="api.getTriggerProps()" />
  <MenuPopup :api="api" :service="service" :items="items" :state="state" :class="props.class">
    <template v-if="$slots.header" #header><slot name="header" /></template>
  </MenuPopup>
</template>
