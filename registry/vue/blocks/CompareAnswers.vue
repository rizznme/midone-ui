<script setup lang="ts">
// Compare answers: one prompt, three models answering side by side as they write. Each shows
// how long it took and how many words it used; the first to finish is marked fastest. Run
// again asks them all once more.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The answers are demo data.
import { computed, onBeforeUnmount, ref, watch } from "vue";
import Badge from "../Badge.vue";
import Box from "../Box.vue";
import Button from "../Button.vue";

const CARD = "flex w-full min-w-0 max-w-2xl flex-col gap-2 bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))] from-transparent to-transparent p-2";
const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const PROMPT = "Write a short note to our regulars about Saturday's late opening.";
// Each model's answer, and how many characters it writes in a tenth of a second.
const MODELS = [
  { name: "Swift", meta: "1 credit", speed: 9, answer: "Heads up: this Saturday we open at 10:00 instead of 8:00 while the espresso machine gets serviced. See you then!" },
  { name: "Auto", meta: "3 credits", speed: 6, answer: "This Saturday we'll open a little later, at 10:00, while our espresso machine has its yearly service. Your usual order will be ready and waiting." },
  { name: "Deep", meta: "8 credits", speed: 4, answer: "A small change this weekend: on Saturday we open at 10:00 rather than 8:00, so our espresso machine can be serviced. Thank you for your patience, and see you for your morning coffee." },
];
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const doneAt = MODELS.map((m) => Math.ceil(m.answer.length / m.speed));
const fastest = Math.min(...doneAt);

const props = defineProps<{ class?: string }>();
const tick = ref(0); // tenths of a second since the run started

// Ten ticks a second until every model has written its whole answer.
const finished = computed(() => MODELS.every((m) => tick.value * m.speed >= m.answer.length));
let timer: ReturnType<typeof setTimeout> | undefined;
watch(
  tick,
  () => {
    clearTimeout(timer);
    if (!finished.value) timer = setTimeout(() => tick.value++, 100);
  },
  { immediate: true },
);
onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <Box :class="props.class ? `${CARD} ${props.class}` : CARD">
    <div class="flex items-center gap-3 px-2 pt-1">
      <div class="min-w-0 flex-1 leading-tight">
        <p class="text-sm font-medium text-foreground">Compare answers</p>
        <p class="mt-0.5 text-xs text-muted-foreground">3 models, one prompt</p>
      </div>
      <Button size="sm" look="outline" variant="ghost" :disabled="!finished" @click="tick = 0">Run again</Button>
    </div>
    <div :class="[PANEL, 'flex flex-col gap-3 p-3']">
      <div class="rounded-control bg-muted/60 px-3 py-2.5">
        <p class="text-xs text-muted-foreground">Prompt</p>
        <p class="mt-1 text-sm text-foreground">{{ PROMPT }}</p>
      </div>
      <div class="grid gap-3 sm:grid-cols-3">
        <section v-for="(m, i) in MODELS" :key="m.name" class="flex min-h-56 flex-col rounded-control border border-border p-3">
          <div class="flex items-center justify-between gap-2">
            <span class="text-sm font-medium text-foreground">{{ m.name }}</span>
            <Badge v-if="tick >= doneAt[i] && doneAt[i] === fastest" variant="success" look="outline">Fastest</Badge>
            <span v-else class="text-xs text-muted-foreground">{{ m.meta }}</span>
          </div>
          <p class="mt-2 flex-1 text-xs leading-relaxed text-foreground">{{ m.answer.slice(0, tick * m.speed) }}<span v-if="tick < doneAt[i]" aria-hidden="true" class="ms-0.5 inline-block h-3 w-1.5 animate-pulse rounded-[1px] bg-primary align-middle motion-reduce:animate-none" /></p>
          <p class="mt-3 border-t border-dashed border-border pt-2 text-xs text-muted-foreground tabular-nums">{{ tick >= doneAt[i] ? `${(doneAt[i] / 10).toFixed(1)} s · ${words(m.answer)} words` : "Writing…" }}</p>
        </section>
      </div>
    </div>
  </Box>
</template>
