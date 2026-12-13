<script setup lang="ts">
// Assistant message: one reply from the café's assistant. How long it thought sits on top; the
// words fade in one by one, then copy, thumbs and retry appear under them. Retry writes it again.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The reply is demo data.
import { onBeforeUnmount, ref, watch } from "vue";
import Box from "../Box.vue";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  sparkles: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
  copy: ["M8 8h12v12H8z", "M4 16V4h12"],
  up: ["M7 10v12", "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"],
  down: ["M17 14V2", "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"],
  retry: ["M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", "M3 3v5h5"],
  check: ["M20 6 9 17l-5-5"],
};
const SVG = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" } as const;

const CARD = "flex w-full min-w-0 max-w-md flex-col gap-3 p-4";
const REPLY = "Two things stood out this week. Oat milk ran out on Thursday and Friday, and the new Flores beans sold 30% faster than the house blend. I'd order 6 more litres of oat milk before the weekend.";
const WORDS = REPLY.split(" ");
const ACTION = "flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring aria-pressed:text-primary";

const props = defineProps<{ class?: string }>();
const shown = ref(0); // words in
const vote = ref<"up" | "down" | null>(null);
const copied = ref(false);

// A word every 70 ms, after the thinking line.
let timer: ReturnType<typeof setTimeout> | undefined;
watch(
  shown,
  (n) => {
    clearTimeout(timer);
    if (n < WORDS.length) timer = setTimeout(() => shown.value++, n === 0 ? 600 : 70);
  },
  { immediate: true },
);
onBeforeUnmount(() => clearTimeout(timer));

const copy = () => (navigator.clipboard?.writeText(REPLY).catch(() => {}), (copied.value = true));
const again = () => ((shown.value = 0), (vote.value = null), (copied.value = false));
</script>

<template>
  <Box :class="props.class ? `${CARD} ${props.class}` : CARD">
    <div class="flex items-center gap-2">
      <span class="flex size-6 items-center justify-center rounded-item bg-primary text-primary-foreground"><svg v-bind="SVG" class="size-3.5"><path v-for="d in ICONS.sparkles" :key="d" :d="d" /></svg></span>
      <span class="text-sm font-medium text-foreground">Café assistant</span>
      <span class="text-xs text-muted-foreground">2:14 PM</span>
    </div>
    <p class="text-xs text-muted-foreground">Thought for 12s</p>
    <p class="text-sm leading-relaxed text-foreground"><span v-for="(w, i) in WORDS" :key="i" :class="['transition-[opacity,filter] duration-300 motion-reduce:transition-none', i < shown ? 'opacity-100 blur-none' : 'opacity-0 blur-sm']">{{ i ? ` ${w}` : w }}</span></p>
    <div :class="['-ms-1.5 flex items-center gap-0.5 transition-opacity', shown < WORDS.length && 'invisible opacity-0']">
      <button type="button" :aria-label="copied ? 'Copied' : 'Copy'" :class="ACTION" @click="copy"><svg v-bind="SVG" class="size-3.5"><path v-for="d in ICONS[copied ? 'check' : 'copy']" :key="d" :d="d" /></svg></button>
      <button type="button" aria-label="Good answer" :aria-pressed="vote === 'up'" :class="ACTION" @click="vote = vote === 'up' ? null : 'up'"><svg v-bind="SVG" class="size-3.5"><path v-for="d in ICONS.up" :key="d" :d="d" /></svg></button>
      <button type="button" aria-label="Bad answer" :aria-pressed="vote === 'down'" :class="ACTION" @click="vote = vote === 'down' ? null : 'down'"><svg v-bind="SVG" class="size-3.5"><path v-for="d in ICONS.down" :key="d" :d="d" /></svg></button>
      <button type="button" aria-label="Write it again" :class="ACTION" @click="again"><svg v-bind="SVG" class="size-3.5"><path v-for="d in ICONS.retry" :key="d" :d="d" /></svg></button>
    </div>
  </Box>
</template>
