<script setup lang="ts">
// Chart answer: a question about the café's numbers, answered with a chart. The assistant runs
// its query, then writes the answer and draws the weeks as bars; follow-up questions sit under
// it. Ask again replays it.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The numbers are demo data.
import { onBeforeUnmount, ref, watch } from "vue";
import Box from "../Box.vue";
import Button from "../Button.vue";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  sparkles: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
  check: ["M20 6 9 17l-5-5"],
};
const SVG = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" } as const;

const CARD = "flex w-full min-w-0 max-w-md flex-col gap-2 bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))] from-transparent to-transparent p-2";
const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const QUESTION = "How did GoFood orders move in November?";
const ANSWER = "GoFood orders rose 18% to 1,284. Week 4 was the busiest, with the new winter drinks.";
const WEEKS = [
  { label: "Week 1", orders: 268 },
  { label: "Week 2", orders: 301 },
  { label: "Week 3", orders: 322 },
  { label: "Week 4", orders: 393 },
];
const MAX = Math.max(...WEEKS.map((w) => w.orders));
const FOLLOW = ["Compare with GrabFood", "Show it by day"];
const SUMMARY = `GoFood orders by week: ${WEEKS.map((w) => `${w.label} ${w.orders}`).join(", ")}`;

const props = defineProps<{ class?: string }>();
const step = ref(0); // 0 querying, 1 answered, 2 drawn

let timer: ReturnType<typeof setTimeout> | undefined;
watch(
  step,
  (n) => {
    clearTimeout(timer);
    if (n < 2) timer = setTimeout(() => step.value++, n === 0 ? 1600 : 500);
  },
  { immediate: true },
);
onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <Box :class="props.class ? `${CARD} ${props.class}` : CARD">
    <div :class="[PANEL, 'flex flex-col gap-4 p-4']">
      <div class="flex items-start justify-end gap-2">
        <p class="rounded-box rounded-tr-item bg-muted px-3 py-2 text-sm text-foreground">{{ QUESTION }}</p>
        <span class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-[0.625rem] font-medium text-primary-foreground">RP</span>
      </div>
      <p class="flex items-center gap-2 text-xs text-muted-foreground">
        <span v-if="step === 0" class="size-3.5 animate-spin rounded-full border-2 border-primary/20 border-t-primary motion-reduce:animate-none" />
        <svg v-else v-bind="SVG" class="size-3.5 text-success"><path v-for="d in ICONS.check" :key="d" :d="d" /></svg>
        {{ step === 0 ? "Reading November's orders…" : "Read 1,284 orders from November" }}
      </p>
      <div v-if="step === 0" class="flex flex-col gap-2">
        <span v-for="w in [72, 48]" :key="w" class="h-2 animate-pulse rounded-full bg-muted motion-reduce:animate-none" :style="{ width: `${w}%` }" />
      </div>
      <p v-else class="text-sm leading-relaxed text-foreground">{{ ANSWER }}</p>
      <div class="flex h-40 items-end gap-3 border-b border-border pb-px" role="img" :aria-label="SUMMARY">
        <div v-for="w in WEEKS" :key="w.label" class="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
          <span :class="['text-xs text-muted-foreground tabular-nums transition-opacity', step < 2 && 'opacity-0']">{{ w.orders }}</span>
          <span class="w-full rounded-t-item border border-b-0 border-primary/90 bg-primary/40 transition-[height] duration-500" :style="{ height: step < 2 ? '0%' : `${(w.orders / MAX) * 78}%` }" />
        </div>
      </div>
      <div class="-mt-2 flex gap-3">
        <span v-for="w in WEEKS" :key="w.label" class="flex-1 text-center text-xs text-muted-foreground">{{ w.label }}</span>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <span v-for="f in FOLLOW" :key="f" :class="['flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs text-foreground', step < 2 && 'invisible']">
          <svg v-bind="SVG" class="size-3 text-primary"><path v-for="d in ICONS.sparkles" :key="d" :d="d" /></svg>
          {{ f }}
        </span>
        <span class="flex-1" />
        <Button size="sm" look="text" variant="ghost" :disabled="step < 2" @click="step = 0">Ask again</Button>
      </div>
    </div>
  </Box>
</template>
