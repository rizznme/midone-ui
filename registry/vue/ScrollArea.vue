<script setup lang="ts">
import * as zag from "@zag-js/scroll-area";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, ref, useId } from "vue";
import { cn } from "./cn";

// @midone-classes scroll-area (written by npm run sync from spec/scroll-area.js: change them there)
const classes = {
  root: "relative overflow-hidden",
  viewport: "size-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
  content: "",
  scrollbar: "pointer-events-none relative m-1 flex rounded-full bg-accent opacity-0 transition-opacity duration-150 data-hover:pointer-events-auto data-hover:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0 data-[orientation=horizontal]:h-1.5 data-[orientation=vertical]:w-1.5 data-[orientation=horizontal]:[&:not([data-overflow-x])]:hidden data-[orientation=vertical]:[&:not([data-overflow-y])]:hidden",
  thumb: "rounded-[inherit] bg-muted-foreground/40 data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
  corner: "bg-transparent",
} as const;
// @end

const props = defineProps<{ class?: string }>();
const emit = defineEmits<{ scroll: [event: Event] }>();
/** The element that scrolls, for code that reads or sets its scroll position. */
const viewport = ref<HTMLElement>();
defineExpose({ viewport });
const id = useId()!;
const service = useMachine(zag.machine, { id });
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!-- <ScrollArea class="h-72" @scroll="onScroll">...</ScrollArea>; ref.viewport is the element that scrolls -->
<template>
  <div v-bind="api.getRootProps()" data-midone="scroll-area" :class="cn(classes.root, props.class)">
    <div ref="viewport" v-bind="api.getViewportProps()" :class="classes.viewport" @scroll.passive="emit('scroll', $event)">
      <div v-bind="api.getContentProps()" :class="classes.content"><slot /></div>
    </div>
    <div v-bind="api.getScrollbarProps({ orientation: 'vertical' })" :class="classes.scrollbar"><div v-bind="api.getThumbProps({ orientation: 'vertical' })" :class="classes.thumb" /></div>
    <div v-bind="api.getScrollbarProps({ orientation: 'horizontal' })" :class="classes.scrollbar"><div v-bind="api.getThumbProps({ orientation: 'horizontal' })" :class="classes.thumb" /></div>
    <div v-bind="api.getCornerProps()" :class="classes.corner" />
  </div>
</template>
