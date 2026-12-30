<script setup lang="ts">
import * as zag from "@zag-js/scroll-area";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, onBeforeUnmount, onMounted, ref, useId } from "vue";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes scroll-area (written by npm run sync from spec/scroll-area.js: change them there)
const classes = {
  root: "relative overflow-hidden",
  viewport: "peer size-full outline-none [scrollbar-width:none] focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset [&::-webkit-scrollbar]:hidden",
  content: "",
  scrollbar: "pointer-events-none relative z-20 m-1 flex rounded-full bg-accent opacity-0 transition-opacity duration-150 data-hover:pointer-events-auto data-hover:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0 data-[orientation=horizontal]:h-1.5 data-[orientation=vertical]:w-1.5 data-[orientation=horizontal]:[&:not([data-overflow-x])]:hidden data-[orientation=vertical]:[&:not([data-overflow-y])]:hidden",
  thumb: "rounded-[inherit] bg-muted-foreground/40 data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
  corner: "bg-transparent",
  fadeTop: "pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-linear-to-b from-[var(--scroll-fade,var(--color-popover))] to-transparent opacity-0 transition-opacity duration-150 peer-[[data-overflow-y]:not([data-at-top])]:opacity-100",
  fadeBottom: "pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-linear-to-t from-[var(--scroll-fade,var(--color-popover))] to-transparent opacity-0 transition-opacity duration-150 peer-[[data-overflow-y]:not([data-at-bottom])]:opacity-100",
} as const;
// @end

const props = defineProps<{ class?: string; fade?: boolean }>();
const emit = defineEmits<{ scroll: [event: Event] }>();
/** The element that scrolls, for code that reads or sets its scroll position. */
const viewport = ref<HTMLElement>();
defineExpose({ viewport });
const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({ id, dir: dir.value })));
const api = computed(() => zag.connect(service, normalizeProps));
// Keyboard scrolling: with nothing focusable inside (a long text), the viewport itself takes focus,
// so arrows and Page Down reach it. With a link or a field inside it stays out of the tab order:
// focus inside scrolls it already, and a dialog's first focus lands on its first field.
const FOCUSABLE = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1']), [contenteditable='true']";
const keyboard = ref(false);
let watch: MutationObserver | undefined;
onMounted(() => {
  const el = viewport.value!;
  const check = () => (keyboard.value = !el.querySelector(FOCUSABLE));
  check();
  watch = new MutationObserver(check);
  watch.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ["disabled", "tabindex", "href", "contenteditable"] });
});
onBeforeUnmount(() => watch?.disconnect());
</script>

<!-- <ScrollArea class="h-72" @scroll="onScroll">...</ScrollArea>; ref.viewport is the element that scrolls; fade: the edges fade where content runs on -->
<template>
  <div v-bind="api.getRootProps()" data-midone="scroll-area" :class="cn(classes.root, props.class)">
    <div ref="viewport" v-bind="api.getViewportProps()" :tabindex="keyboard ? 0 : undefined" :class="classes.viewport" @scroll.passive="emit('scroll', $event)">
      <div v-bind="api.getContentProps()" :class="classes.content"><slot /></div>
    </div>
    <div v-if="props.fade" data-midone-part="fade" :class="classes.fadeTop" />
    <div v-if="props.fade" data-midone-part="fade" :class="classes.fadeBottom" />
    <div v-bind="api.getScrollbarProps({ orientation: 'vertical' })" :class="classes.scrollbar"><div v-bind="api.getThumbProps({ orientation: 'vertical' })" :class="classes.thumb" /></div>
    <div v-bind="api.getScrollbarProps({ orientation: 'horizontal' })" :class="classes.scrollbar"><div v-bind="api.getThumbProps({ orientation: 'horizontal' })" :class="classes.thumb" /></div>
    <div v-bind="api.getCornerProps()" :class="classes.corner" />
  </div>
</template>
