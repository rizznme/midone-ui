<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { cn } from "./cn";
import { createElasticSlider, type ElasticSliderHandle } from "./elastic-slider-core";

// @midone-classes elastic-slider (written by npm run sync from spec/elastic-slider.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-3 select-none data-disabled:pointer-events-none data-disabled:opacity-50",
  head: "flex items-center justify-between text-xs",
  label: "font-medium",
  value: "text-muted-foreground tabular-nums transition-opacity duration-150 data-hidden:opacity-0",
  control: "relative flex h-6 touch-none items-center",
  track: "relative h-1.5 w-full rounded-full bg-muted",
  range: "absolute inset-y-0 start-0 rounded-full bg-primary",
  thumb: "absolute top-1/2 size-4 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 cursor-grab rounded-full border-2 border-primary bg-card shadow-control outline-none transition-[scale,box-shadow] duration-150 ease-out hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring data-dragging:scale-125 data-dragging:cursor-grabbing",
  tag: "pointer-events-none absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 origin-bottom rounded-item bg-foreground px-2 py-0.5 text-xs font-medium whitespace-nowrap text-background tabular-nums opacity-0 transition-opacity duration-150 data-shown:opacity-100",
} as const;
// @end

/** Only what is set, so a prop left out keeps the engine's own. */
const set = <T extends object>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;

const props = withDefaults(defineProps<{
  /** Visible label; it also names the slider for screen readers. */
  label: string;
  /** Lowest value. */
  min?: number;
  /** Highest value. */
  max?: number;
  /** How much one step changes the value. */
  step?: number;
  /** After the number in the readout and the tag: "%", " px". */
  suffix?: string;
  /** Submits the value with a form under this name. */
  name?: string;
  /** Can't be used, and looks it. */
  disabled?: boolean;
  class?: string;
}>(), { min: 0, max: 100, step: 1 });
const model = defineModel<number>();
const el = ref<HTMLDivElement>();
let flow: ElasticSliderHandle | null = null;
const options = () => set({ label: props.label, min: props.min, max: props.max, step: props.step, suffix: props.suffix, name: props.name, disabled: props.disabled, value: model.value });
onMounted(() => {
  flow = createElasticSlider(el.value!, classes, { ...options(), onValueChange: (v: number) => (model.value = v) } as Parameters<typeof createElasticSlider>[2]);
});
// By what they say, not by identity: an inline object or array is new each render.
watch(() => JSON.stringify(options()), () => flow?.update(options()));
onBeforeUnmount(() => flow?.destroy());
</script>

<!-- <ElasticSlider v-model="volume" label="Volume" suffix="%" /> -->
<!-- Its content is the engine's (registry/core/elastic-slider.ts), never Vue's. -->
<template>
  <div ref="el" data-midone="elastic-slider" :class="cn(classes.root, props.class)" />
</template>
