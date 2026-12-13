<script setup lang="ts">
// Thinking steps: what the assistant thinks while it works, then what it did. Thinking counts
// the seconds while its thoughts are written out; once done it folds into "Thought for 12s"
// over the steps it took, each with a check. Both parts open and close.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The thoughts are demo data.
import { computed, onBeforeUnmount, ref, watch } from "vue";
import Box from "../Box.vue";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  chevron: ["m18 15-6-6-6 6"],
  done: ["M22 11.08V12a10 10 0 1 1-5.93-9.14", "m9 11 3 3L22 4"],
};
const SVG = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" } as const;

const CARD = "flex w-full min-w-0 max-w-md flex-col gap-3 p-4";
const THOUGHTS = [
  "The question is which drinks to cut from the winter menu. Sort the last four weeks of sales by drink, then look at the margin, so a cheap drink that sells a lot is not cut by mistake.",
  "Two drinks are new this month, so give them the weeks they have instead of four.",
];
const STEPS = [
  { title: "Searched 4 weekly sales reports", note: "28 drinks" },
  { title: "Read the cost sheet", note: "Google Sheets" },
  { title: "Compared margin with sales", note: "" },
];
const TEXT = THOUGHTS.join("\n");
const THINK = 12; // seconds it thinks for
const TOGGLE = "flex w-fit cursor-pointer items-center gap-2 rounded-item text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring";

const props = defineProps<{ class?: string }>();
const tenths = ref(0);
const openThoughts = ref(true);
const openSteps = ref(true);

// Thinking runs for THINK seconds, the thoughts written out over the first eight.
let timer: ReturnType<typeof setTimeout> | undefined;
watch(
  tenths,
  (n) => {
    clearTimeout(timer);
    if (n < THINK * 10) timer = setTimeout(() => tenths.value++, 100);
  },
  { immediate: true },
);
onBeforeUnmount(() => clearTimeout(timer));

const done = computed(() => tenths.value >= THINK * 10);
const written = computed(() => TEXT.slice(0, Math.round((Math.min(tenths.value, 80) / 80) * TEXT.length)).split("\n"));
</script>

<template>
  <Box :class="props.class ? `${CARD} ${props.class}` : CARD">
    <button type="button" :aria-expanded="openThoughts" :class="[TOGGLE, 'text-muted-foreground hover:text-foreground']" @click="openThoughts = !openThoughts">
      <svg v-if="done" v-bind="SVG" class="size-4 text-success"><path v-for="d in ICONS.done" :key="d" :d="d" /></svg>
      <span v-else class="size-4 animate-spin rounded-full border-2 border-primary/20 border-t-primary motion-reduce:animate-none" />
      <span :class="!done && 'text-foreground'">{{ done ? `Thought for ${THINK}s` : "Thinking…" }}</span>
      <span v-if="!done" class="text-xs tabular-nums">{{ Math.floor(tenths / 10) }}s</span>
      <svg v-bind="SVG" :class="['size-3.5 transition-transform', !openThoughts && 'rotate-180']"><path v-for="d in ICONS.chevron" :key="d" :d="d" /></svg>
    </button>
    <div v-if="openThoughts" class="ms-2 flex flex-col gap-2 border-s border-border ps-4 text-sm leading-relaxed text-muted-foreground">
      <p v-for="(t, i) in written" :key="i">{{ t }}</p>
    </div>
    <template v-if="done">
      <button type="button" :aria-expanded="openSteps" :class="[TOGGLE, 'font-medium text-foreground']" @click="openSteps = !openSteps">
        Steps
        <svg v-bind="SVG" :class="['size-3.5 text-muted-foreground transition-transform', !openSteps && 'rotate-180']"><path v-for="d in ICONS.chevron" :key="d" :d="d" /></svg>
      </button>
      <ul v-if="openSteps" class="ms-2 flex flex-col gap-2 border-s border-border ps-4">
        <li v-for="s in STEPS" :key="s.title" class="flex items-center gap-2 text-sm text-foreground">
          <svg v-bind="SVG" class="size-4 shrink-0 text-success"><path v-for="d in ICONS.done" :key="d" :d="d" /></svg>
          {{ s.title }}
          <span v-if="s.note" class="text-xs text-muted-foreground">{{ s.note }}</span>
        </li>
      </ul>
      <button type="button" class="w-fit cursor-pointer rounded-item text-xs text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring" @click="tenths = 0">Think again</button>
    </template>
  </Box>
</template>
