<script setup lang="ts">
import * as zag from "@zag-js/carousel";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes carousel (written by npm run sync from spec/carousel.js: change them there)
const classes = {
  root: "relative flex w-full flex-col gap-3",
  itemGroup: "overflow-hidden rounded-box",
  item: "relative overflow-hidden rounded-box [&>img]:size-full [&>img]:object-cover",
  control: "flex items-center justify-between gap-3",
  prev: "flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card shadow-control outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50 [&>svg]:size-4 rtl:[&>svg]:-scale-x-100",
  next: "flex size-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card shadow-control outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50 [&>svg]:size-4 rtl:[&>svg]:-scale-x-100",
  indicatorGroup: "flex items-center gap-1.5",
  indicator: "h-1.5 w-4 cursor-pointer rounded-full bg-input transition-all outline-none focus-visible:ring-3 focus-visible:ring-ring data-current:w-8 data-current:bg-primary",
} as const;
// @end

const props = withDefaults(defineProps<{ count: number; slidesPerPage?: number; spacing?: string; loop?: boolean; autoplay?: boolean; class?: string }>(), { slidesPerPage: 1, spacing: "16px" });
const emit = defineEmits<{ pageChange: [page: number] }>();
const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({ id, dir: dir.value, slideCount: props.count, slidesPerPage: props.slidesPerPage, spacing: props.spacing, loop: props.loop, autoplay: props.autoplay, onPageChange: (d: { page: number }) => emit("pageChange", d.page) })));
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!-- <Carousel :count="photos.length" loop><template #slide="{ index }"><img :src="photos[index].src" alt="" /></template></Carousel> -->
<template>
  <div v-bind="api.getRootProps()" data-midone="carousel" :class="cn(classes.root, props.class)">
    <div v-bind="api.getItemGroupProps()" :class="classes.itemGroup">
      <div v-for="index in count" :key="index" v-bind="api.getItemProps({ index: index - 1 })" :class="classes.item"><slot name="slide" :index="index - 1" /></div>
    </div>
    <div v-bind="api.getControlProps()" :class="classes.control">
      <button v-bind="api.getPrevTriggerProps()" :class="classes.prev">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6" /></svg>
      </button>
      <div v-bind="api.getIndicatorGroupProps()" :class="classes.indicatorGroup">
        <button v-for="(_, index) in api.pageSnapPoints" :key="index" v-bind="api.getIndicatorProps({ index })" :class="classes.indicator" />
      </div>
      <button v-bind="api.getNextTriggerProps()" :class="classes.next">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg>
      </button>
    </div>
  </div>
</template>
