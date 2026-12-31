<script setup lang="ts">
import * as zag from "@zag-js/dialog";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, ref, useId, watch } from "vue";
import { cn } from "./cn";
import ScrollArea from "./ScrollArea.vue";

import { useDir } from "./dir";
// @midone-classes dialog (written by npm run sync from spec/dialog.js: change them there)
const classes = {
  layer: "contents",
  backdrop: "fixed inset-0 z-70 bg-overlay backdrop-blur-xs transition-[opacity,display] duration-200 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-150",
  positioner: "fixed inset-0 z-70 flex items-center justify-center p-4 transition-[display] transition-discrete duration-200",
  content: "relative w-full max-w-lg px-6 pt-6 pb-7 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-200 starting:translate-y-2 data-[state=closed]:translate-y-1 data-[state=closed]:duration-150",
  title: "pe-10 text-base font-medium",
  description: "mt-1.5 text-muted-foreground",
  body: "-mx-6 mt-5 [&>[data-part=viewport]]:max-h-[calc(100dvh-12rem)]",
  bodyInner: "px-6 py-1",
  close: "absolute top-5 end-5 flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
} as const;
// @end

// portal: it goes to the end of <body> (default), so a blurred or transformed parent can't
// hold its fixed backdrop inside itself.
const props = withDefaults(defineProps<{ title: string; description?: string; defaultOpen?: boolean; portal?: boolean; class?: string }>(), { portal: true });
const open = defineModel<boolean | undefined>("open", { default: undefined });
const emit = defineEmits<{ openChange: [open: boolean] }>();

const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({
  id, dir: dir.value,
  open: open.value,
  defaultOpen: props.defaultOpen,
  onOpenChange: (details: { open: boolean }) => {
    open.value = details.open;
    emit("openChange", details.open);
  },
})));
const api = computed(() => zag.connect(service, normalizeProps));
const close = () => api.value.setOpen(false);
// Overlays share one z-index, so the one opened last must come last: a dialog opened
// from a sheet goes over it, whichever was mounted first.
const layer = ref<HTMLElement | null>(null);
watch(() => api.value.open, (isOpen) => {
  if (isOpen && props.portal && layer.value) document.body.append(layer.value);
}, { flush: "post" });
</script>

<!--
  <Dialog title="Delete this file?">
    <template #trigger="{ props }"><Button v-bind="props">Delete</Button></template>
    <template #default="{ close }"><Button @click="close">Cancel</Button></template>
  </Dialog>
-->
<template>
  <slot name="trigger" :props="api.getTriggerProps()" />
  <Teleport to="body" :disabled="!portal">
  <div ref="layer" :class="classes.layer">
  <div v-bind="api.getBackdropProps()" :class="classes.backdrop" />
  <div v-bind="api.getPositionerProps()" :class="classes.positioner">
    <div v-bind="api.getContentProps()" data-midone="dialog" :class="cn(classes.content, props.class)">
      <h2 v-bind="api.getTitleProps()" :class="classes.title">{{ title }}</h2>
      <p v-if="description" v-bind="api.getDescriptionProps()" :class="classes.description">{{ description }}</p>
      <ScrollArea v-if="$slots.default" fade :class="classes.body"><div :class="classes.bodyInner"><slot :close="close" /></div></ScrollArea>
      <button v-bind="api.getCloseTriggerProps()" aria-label="Close" :class="classes.close">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
      </button>
    </div>
  </div>
  </div>
  </Teleport>
</template>
