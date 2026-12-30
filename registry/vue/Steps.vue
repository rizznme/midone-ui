<script setup lang="ts">
import * as zag from "@zag-js/steps";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes steps (written by npm run sync from spec/steps.js: change them there)
const classes = {
  root: "w-full",
  list: "flex items-center gap-3",
  item: "group/step flex flex-1 items-center gap-3 last:flex-none",
  trigger: "flex shrink-0 cursor-pointer items-center gap-2.5 rounded-item text-start outline-none focus-visible:ring-3 focus-visible:ring-ring disabled:cursor-default",
  indicator: "grid size-6 shrink-0 place-items-center rounded-full border border-input bg-card text-xs font-medium tabular-nums text-muted-foreground transition-[background-color,border-color,color] duration-200 ease-out data-current:border-primary data-current:text-primary data-complete:border-primary data-complete:bg-primary data-complete:text-primary-foreground [&_svg]:size-3",
  title: "text-sm font-medium text-muted-foreground transition-colors duration-200 group-data-current/step:text-foreground group-data-complete/step:text-foreground",
  description: "block text-xs font-normal text-muted-foreground",
  separator: "h-px min-w-4 flex-1 bg-border transition-colors duration-300 data-complete:bg-primary",
} as const;
// @end

export type Step = { title: string; description?: string };
const props = withDefaults(defineProps<{ steps: Step[]; defaultStep?: number; linear?: boolean; class?: string }>(), { linear: true });
const step = defineModel<number | undefined>("step", { default: undefined });
const emit = defineEmits<{ stepChange: [step: number] }>();

const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({
  id, dir: dir.value,
  count: props.steps.length,
  step: step.value,
  defaultStep: props.defaultStep,
  linear: props.linear,
  onStepChange: (d: { step: number }) => {
    step.value = d.step;
    emit("stepChange", d.step);
  },
})));
const api = computed(() => zag.connect(service, normalizeProps));
// A progress list, not tabs: each step's content is the page's own, so zag's tablist roles would
// point (aria-controls) at panels that don't exist. Steps are buttons in a list; the current one
// carries aria-current="step".
const listProps = computed(() => {
  const { role: _r, "aria-owns": _o, "aria-orientation": _a, ...p } = api.value.getListProps() as Record<string, unknown>;
  return p;
});
const triggerProps = (index: number) => {
  const { role: _t, "aria-controls": _c, "aria-selected": _s, ...p } = api.value.getTriggerProps({ index }) as Record<string, unknown>;
  return p;
};
</script>

<!-- <Steps v-model:step="step" :steps="[{ title: 'Your business' }, { title: 'Payments' }, { title: 'Go live' }]" /> -->
<template>
  <div v-bind="api.getRootProps()" data-midone="steps" :class="cn(classes.root, props.class)">
    <ol v-bind="listProps" :class="classes.list">
      <li v-for="(s, index) in steps" :key="index" v-bind="api.getItemProps({ index })" :class="classes.item">
        <button v-bind="triggerProps(index)" :disabled="linear && !api.getItemState({ index }).completed" :class="classes.trigger">
          <span v-bind="api.getIndicatorProps({ index })" :class="classes.indicator">
            <svg v-if="api.getItemState({ index }).completed" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
            <template v-else>{{ index + 1 }}</template>
          </span>
          <span :class="classes.title">{{ s.title }}<span v-if="s.description" :class="classes.description">{{ s.description }}</span></span>
        </button>
        <span v-if="index < steps.length - 1" v-bind="api.getSeparatorProps({ index })" :class="classes.separator" />
      </li>
    </ol>
  </div>
</template>
