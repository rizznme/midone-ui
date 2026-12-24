<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { cn } from "./cn";
import { createImageCompare, type ImageCompareHandle } from "./image-compare-core";

// @midone-classes image-compare (written by npm run sync from spec/image-compare.js: change them there)
const classes = {
  root: "relative w-full touch-none overflow-hidden rounded-box bg-muted select-none",
  image: "block h-full w-full object-cover",
  before: "absolute inset-0 h-full w-full object-cover",
  line: "pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-card shadow-control",
  handle: "absolute top-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-card text-foreground shadow-popup outline-none transition-[scale] duration-150 ease-out hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring data-dragging:scale-110",
  tag: "pointer-events-none absolute top-3 rounded-full bg-background/75 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur transition-opacity duration-200",
} as const;
// @end

/** Only what is set, so a prop left out keeps the engine's own. */
const set = <T extends object>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;

const props = withDefaults(defineProps<{
  /** The picture before: its address and what it shows. */
  before: { src: string; alt: string };
  /** The picture after. */
  after: { src: string; alt: string };
  /** The words in the top corners. Empty strings hide them. */
  labels?: [string, string];
  class?: string;
}>(), {  });
const model = defineModel<number>();
const el = ref<HTMLDivElement>();
let flow: ImageCompareHandle | null = null;
const options = () => set({ before: props.before, after: props.after, labels: props.labels, value: model.value });
onMounted(() => {
  flow = createImageCompare(el.value!, classes, { ...options(), onValueChange: (v: number) => (model.value = v) } as Parameters<typeof createImageCompare>[2]);
});
// By what they say, not by identity: an inline object or array is new each render.
watch(() => JSON.stringify(options()), () => flow?.update(options()));
onBeforeUnmount(() => flow?.destroy());
</script>

<!-- <ImageCompare class="aspect-[4/3]" :before="{ src: before, alt: 'The kitchen before' }" :after="{ src: after, alt: 'The kitchen after' }" /> -->
<!-- Its content is the engine's (registry/core/image-compare.ts), never Vue's. -->
<template>
  <div ref="el" data-midone="image-compare" :class="cn(classes.root, props.class)" />
</template>
