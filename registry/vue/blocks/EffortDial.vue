<script setup lang="ts">
// Effort dial: how hard the assistant should think before it answers. Four stops on a ticked
// track (drag, click or use the arrow keys); under it what the stop means, how long it takes and
// what it costs. A dot marks the stop most people pick.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The levels are demo data.
import { computed, ref } from "vue";
import Box from "../Box.vue";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const INFO = ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 16v-4", "M12 8h.01"];

const CARD = "flex w-full min-w-0 max-w-sm flex-col gap-2 bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))] from-transparent to-transparent p-2";
const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const LEVELS = [
  { name: "Quick", text: "Answers right away", time: "~3 s", cost: "1×" },
  { name: "Balanced", text: "Checks its work once", time: "~15 s", cost: "2×" },
  { name: "Thorough", text: "Reads every source first", time: "~1 min", cost: "4×" },
  { name: "Deepest", text: "Takes as long as it needs", time: "~5 min", cost: "10×" },
];
const PICKED = 2; // the stop most people pick
const TICKS = 13; // four stops, three small ticks between each
const at = (i: number) => `calc(0.625rem + (100% - 1.25rem) * ${i / 3})`; // where stop i sits on the track

const props = defineProps<{ class?: string }>();
const level = ref(1);
const l = computed(() => LEVELS[level.value]);
</script>

<template>
  <Box :class="props.class ? `${CARD} ${props.class}` : CARD">
    <div :class="[PANEL, 'flex flex-col gap-4 p-4']">
      <p class="flex items-center gap-1.5 text-sm font-medium text-foreground">
        Thinking effort
        <span title="More effort gives better answers to hard questions, and takes longer." class="text-muted-foreground">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-3.5"><path v-for="d in INFO" :key="d" :d="d" /></svg>
        </span>
      </p>
      <div class="relative h-7">
        <div class="absolute inset-x-2.5 inset-y-0 flex items-center justify-between" aria-hidden="true">
          <span v-for="i in TICKS" :key="i" :class="['w-0.5 rounded-full transition-colors', (i - 1) % 4 === 0 ? 'h-4' : 'h-2', i - 1 <= level * 4 ? 'bg-primary' : 'bg-border']" />
        </div>
        <span aria-hidden="true" class="absolute top-0 flex h-7 w-5 -translate-x-1/2 items-center justify-center rounded-item border border-border bg-card shadow-control transition-[left] duration-200" :style="{ left: at(level) }">
          <span class="h-3.5 w-0.5 rounded-full bg-primary" />
        </span>
        <input type="range" :min="0" :max="3" :step="1" :value="level" aria-label="Thinking effort" :aria-valuetext="l.name" class="peer absolute inset-0 size-full cursor-pointer opacity-0" @input="level = Number(($event.target as HTMLInputElement).value)" />
        <span aria-hidden="true" class="pointer-events-none absolute -inset-1 rounded-control peer-focus-visible:ring-3 peer-focus-visible:ring-ring" />
      </div>
      <div class="relative -mt-1 h-4 text-xs" aria-hidden="true">
        <button v-for="(x, i) in LEVELS" :key="x.name" type="button" tabindex="-1" :style="i % 3 ? { left: at(i) } : undefined" :class="['absolute top-0 flex cursor-pointer items-center gap-1 whitespace-nowrap', i === 0 ? 'start-0' : i === 3 ? 'end-0' : '-translate-x-1/2', i === level ? 'font-medium text-foreground' : 'text-muted-foreground hover:text-foreground']" @click="level = i">
          {{ x.name }}
          <span v-if="i === PICKED" class="size-1 rounded-full bg-primary" />
        </button>
      </div>
    </div>
    <div class="flex items-center gap-4 px-3 pt-1 pb-2">
      <span class="min-w-0 flex-1 leading-tight">
        <span class="block text-sm font-medium text-foreground">{{ l.name }}</span>
        <span class="mt-0.5 block truncate text-xs text-muted-foreground">{{ l.text }}</span>
      </span>
      <span class="shrink-0 text-end leading-tight">
        <span class="block text-sm font-medium text-foreground tabular-nums">{{ l.time }}</span>
        <span class="mt-0.5 block text-xs text-muted-foreground">Time</span>
      </span>
      <span class="shrink-0 text-end leading-tight">
        <span class="block text-sm font-medium text-foreground tabular-nums">{{ l.cost }}</span>
        <span class="mt-0.5 block text-xs text-muted-foreground">Credits</span>
      </span>
    </div>
  </Box>
</template>
