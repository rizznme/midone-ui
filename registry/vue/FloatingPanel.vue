<script setup lang="ts">
import * as zag from "@zag-js/floating-panel";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId, watch } from "vue";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes floating-panel (written by npm run sync from spec/floating-panel.js: change them there)
const classes = {
  positioner: "z-60",
  content: "relative flex flex-col overflow-hidden rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100 bg-linear-to-b from-accent to-accent data-maximized:rounded-none data-minimized:box-content",
  drag: "shrink-0",
  header: "flex items-center gap-2.5 py-2.5 ps-4 pe-2",
  heading: "grid min-w-0 flex-1 leading-tight",
  title: "truncate text-sm font-medium",
  description: "truncate text-xs text-muted-foreground",
  control: "flex shrink-0 items-center gap-0.5",
  stage: "flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
  close: "flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
  body: "mx-1.5 mb-1.5 flex min-h-0 flex-1 flex-col overflow-auto rounded-[calc(var(--radius-box)-0.375rem)] border border-border bg-card",
  resize: "z-10 data-[axis=n]:h-2 data-[axis=s]:h-2 data-[axis=e]:w-2 data-[axis=w]:w-2 data-[axis=ne]:z-20 data-[axis=ne]:size-4 data-[axis=nw]:z-20 data-[axis=nw]:size-4 data-[axis=se]:z-20 data-[axis=se]:size-4 data-[axis=sw]:z-20 data-[axis=sw]:size-4",
} as const;
// @end

type Size = { width: number; height: number };
type Point = { x: number; y: number };
const AXES = ["n", "e", "s", "w", "ne", "se", "sw", "nw"] as const;
const GAP = 12;

// portal: it goes to the end of <body> (default), so a transformed parent can't move it.
// size: a fixed size, no moving or resizing (a phone, where it simply fills the screen).
const props = withDefaults(
  defineProps<{ title: string; description?: string; defaultOpen?: boolean; defaultSize?: Size; minSize?: Size; size?: Size; position?: Point; defaultPosition?: Point; draggable?: boolean; resizable?: boolean; portal?: boolean; class?: string; bodyClass?: string }>(),
  { defaultSize: () => ({ width: 384, height: 480 }), minSize: () => ({ width: 280, height: 200 }), draggable: true, resizable: true, portal: true },
);
const open = defineModel<boolean | undefined>("open", { default: undefined });
// rectChange: after the person moves or resizes it, its place and size now, to save and give
// back as defaultPosition and defaultSize.
const emit = defineEmits<{ openChange: [open: boolean]; rectChange: [rect: Point & Size] }>();

// Where it opens: beside its trigger, above it when there's room, its end edge lined up with
// the trigger's; always on screen.
const besideTrigger = (size: Size) => ({ triggerRect }: { triggerRect: DOMRect | null }): Point => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (!triggerRect) return { x: vw - size.width - GAP, y: vh - size.height - GAP };
  const above = triggerRect.top - size.height - GAP;
  const y = above >= GAP ? above : Math.min(triggerRect.bottom + GAP, vh - size.height - GAP);
  const x = Math.min(Math.max(triggerRect.right - size.width, GAP), vw - size.width - GAP);
  return { x, y: Math.max(y, GAP) };
};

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
  defaultSize: props.defaultSize,
  minSize: props.minSize,
  size: props.size,
  position: props.position,
  defaultPosition: props.defaultPosition,
  draggable: props.draggable,
  resizable: props.resizable,
  persistRect: true,
  // A given place wins; otherwise it opens beside its trigger.
  getAnchorPosition: props.defaultPosition ? undefined : besideTrigger(props.size ?? props.defaultSize),
  onPositionChangeEnd: ({ position }: { position: Point }) => emit("rectChange", { ...position, ...api.value.size }),
  onSizeChangeEnd: ({ size }: { size: Size }) => emit("rectChange", { ...api.value.position, ...size }),
  translations: { minimize: "Minimize", maximize: "Maximize", restore: "Restore" },
})));
const api = computed(() => zag.connect(service, normalizeProps));
// While it is moved or resized, nothing on the page gets selected under the pointer.
watch(() => api.value.dragging || api.value.resizing, (busy) => (document.documentElement.style.userSelect = busy ? "none" : ""));
</script>

<!--
  <FloatingPanel title="Notes">
    <template #trigger="{ props }"><Button v-bind="props">Notes</Button></template>
    ...
  </FloatingPanel>
  (icon: <template #icon>...</template>, more header buttons: <template #actions>...</template>)
-->
<template>
  <slot name="trigger" :props="api.getTriggerProps()" />
  <Teleport to="body" :disabled="!portal">
    <div v-bind="api.getPositionerProps()" :class="classes.positioner">
      <div v-bind="api.getContentProps()" data-midone="floating-panel" :class="cn(classes.content, props.class)">
        <div v-bind="api.getDragTriggerProps()" :class="classes.drag">
          <div v-bind="api.getHeaderProps()" :class="classes.header">
            <slot name="icon" />
            <div :class="classes.heading">
              <h2 v-bind="api.getTitleProps()" :class="classes.title">{{ title }}</h2>
              <p v-if="description" :class="classes.description">{{ description }}</p>
            </div>
            <div v-bind="api.getControlProps()" :class="classes.control">
              <slot name="actions" />
              <template v-if="resizable">
                <button v-bind="api.getStageTriggerProps({ stage: 'minimized' })" :class="classes.stage">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14" /></svg>
                </button>
                <button v-bind="api.getStageTriggerProps({ stage: 'maximized' })" :class="classes.stage">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6" /><path d="M9 21H3v-6" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" /></svg>
                </button>
                <button v-bind="api.getStageTriggerProps({ stage: 'default' })" :class="classes.stage">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6" /><path d="M20 10h-6V4" /><path d="M14 10l7-7" /><path d="M3 21l7-7" /></svg>
                </button>
              </template>
              <button v-bind="api.getCloseTriggerProps()" aria-label="Close" :class="classes.close">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
              </button>
            </div>
          </div>
        </div>
        <div v-bind="api.getBodyProps()" :class="cn(classes.body, props.bodyClass)"><slot /></div>
        <template v-if="resizable">
          <div v-for="axis in AXES" :key="axis" v-bind="api.getResizeTriggerProps({ axis })" :class="classes.resize" />
        </template>
      </div>
    </div>
  </Teleport>
</template>
