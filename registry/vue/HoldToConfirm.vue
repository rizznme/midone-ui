<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { cn } from "./cn";
import { createHoldToConfirm, type HoldToConfirmHandle } from "./hold-to-confirm-core";

// @midone-classes hold-to-confirm (written by npm run sync from spec/hold-to-confirm.js: change them there)
const classes = {
  root: "relative inline-flex h-10 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-control border border-danger/40 bg-card px-4 text-sm font-medium text-danger shadow-control outline-none select-none transition-[scale] duration-150 ease-out focus-visible:ring-3 focus-visible:ring-ring active:scale-[0.97] data-done:border-success/40 data-done:text-success data-disabled:pointer-events-none data-disabled:opacity-50",
  fill: "pointer-events-none absolute inset-0 origin-left rtl:origin-right bg-danger/15 data-done:bg-success/15",
  label: "relative flex items-center gap-2",
  icon: "size-4 shrink-0",
} as const;
// @end

/** Only what is set, so a prop left out keeps the engine's own. */
const set = <T extends object>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;

const props = withDefaults(defineProps<{
  /** What it does: "Hold to delete". */
  label: string;
  /** What it says once confirmed. */
  doneLabel?: string;
  /** How long to hold, in milliseconds. */
  duration?: number;
  /** How long it stays confirmed before it can be used again, in milliseconds; 0 keeps it done. */
  resetAfter?: number;
  /** Can't be used, and looks it. */
  disabled?: boolean;
  class?: string;
}>(), { duration: 1200, resetAfter: 2500 });

const emit = defineEmits<{ confirm: [] }>();
const el = ref<HTMLButtonElement>();
let flow: HoldToConfirmHandle | null = null;
const options = () => set({ label: props.label, doneLabel: props.doneLabel, duration: props.duration, resetAfter: props.resetAfter, disabled: props.disabled });
onMounted(() => {
  flow = createHoldToConfirm(el.value!, classes, { ...options(), onConfirm: () => emit("confirm") } as Parameters<typeof createHoldToConfirm>[2]);
});
// By what they say, not by identity: an inline object or array is new each render.
watch(() => JSON.stringify(options()), () => flow?.update(options()));
onBeforeUnmount(() => flow?.destroy());
</script>

<!-- <HoldToConfirm label="Hold to delete" done-label="Deleted" @confirm="deleteProject" /> -->
<!-- Its content is the engine's (registry/core/hold-to-confirm.ts), never Vue's. -->
<template>
  <button ref="el" type="button" data-midone="hold-to-confirm" :class="cn(classes.root, props.class)" />
</template>
