<script setup lang="ts">
import * as zag from "@zag-js/dialog";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, ref, useId, watch } from "vue";
import { cn } from "./cn";
import ScrollArea from "./ScrollArea.vue";

import { useDir } from "./dir";
// @midone-classes sheet (written by npm run sync from spec/sheet.js: change them there)
const classes = {
  layer: "contents",
  backdrop: "fixed inset-0 z-70 bg-overlay backdrop-blur-xs transition-[opacity,display] duration-200 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-150",
  positioner: {
    right: "fixed inset-0 z-70 flex justify-end p-3 transition-[display] transition-discrete duration-300",
    left: "fixed inset-0 z-70 flex justify-start p-3 transition-[display] transition-discrete duration-300",
    top: "fixed inset-0 z-70 flex flex-col justify-start p-3 transition-[display] transition-discrete duration-300",
    bottom: "fixed inset-0 z-70 flex flex-col justify-end p-3 transition-[display] transition-discrete duration-300",
  },
  content: "relative flex flex-col rounded-box border border-border bg-popover text-foreground px-6 pt-6 pb-7 shadow-popup outline-none transition-[opacity,translate,display] duration-300 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-200",
  side: {
    right: "h-full w-3/4 max-w-sm starting:translate-x-[calc(100%+0.75rem)] data-[state=closed]:translate-x-[calc(100%+0.75rem)]",
    left: "h-full w-3/4 max-w-sm starting:-translate-x-[calc(100%+0.75rem)] data-[state=closed]:-translate-x-[calc(100%+0.75rem)]",
    top: "w-full starting:-translate-y-[calc(100%+0.75rem)] data-[state=closed]:-translate-y-[calc(100%+0.75rem)]",
    bottom: "w-full starting:translate-y-[calc(100%+0.75rem)] data-[state=closed]:translate-y-[calc(100%+0.75rem)]",
  },
  title: "pe-10 text-lg font-medium",
  description: "mt-1.5 text-muted-foreground",
  body: "-mx-[var(--sheet-gutter,1.5rem)] mt-5 min-h-0 flex-1",
  bodyInner: "px-[var(--sheet-gutter,1.5rem)] py-1",
  footer: "mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4",
  close: "absolute top-5 end-5 flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
} as const;
// @end

// portal: it goes to the end of <body> (default), so a blurred or transformed parent can't
// hold its fixed backdrop inside itself.
const props = withDefaults(defineProps<{ title: string; description?: string; side?: keyof typeof classes.side; defaultOpen?: boolean; portal?: boolean; class?: string }>(), { side: "right", portal: true });
const open = defineModel<boolean | undefined>("open", { default: undefined });
const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({ id, dir: dir.value, open: open.value, defaultOpen: props.defaultOpen, onOpenChange: (d: { open: boolean }) => (open.value = d.open) })));
const api = computed(() => zag.connect(service, normalizeProps));
const close = () => api.value.setOpen(false);
// Overlays share one z-index, so the one opened last must come last: a dialog opened
// from a sheet goes over it, whichever was mounted first.
const layer = ref<HTMLElement | null>(null);
watch(() => api.value.open, (isOpen) => {
  if (isOpen && props.portal && layer.value) document.body.append(layer.value);
}, { flush: "post" });
</script>

<!-- <Sheet title="Filters" side="right"><template #trigger="{ props }"><Button v-bind="props">Filters</Button></template>...<template #footer="{ close }"><Button @click="close">Apply</Button></template></Sheet> -->
<template>
  <slot name="trigger" :props="api.getTriggerProps()" />
  <Teleport to="body" :disabled="!portal">
  <div ref="layer" :class="classes.layer">
  <div v-bind="api.getBackdropProps()" :class="classes.backdrop" />
  <div v-bind="api.getPositionerProps()" :class="classes.positioner[side]">
    <div v-bind="api.getContentProps()" data-midone="sheet" :class="cn(classes.content, classes.side[side], props.class)">
      <h2 v-bind="api.getTitleProps()" :class="classes.title">{{ title }}</h2>
      <p v-if="description" v-bind="api.getDescriptionProps()" :class="classes.description">{{ description }}</p>
      <ScrollArea v-if="$slots.default" fade :class="classes.body"><div :class="classes.bodyInner"><slot :close="close" /></div></ScrollArea>
      <div v-if="$slots.footer" :class="classes.footer"><slot name="footer" :close="close" /></div>
      <button v-bind="api.getCloseTriggerProps()" aria-label="Close" :class="classes.close">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
      </button>
    </div>
  </div>
  </div>
  </Teleport>
</template>
