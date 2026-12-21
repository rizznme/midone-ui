<script setup lang="ts">
// Call recap: the assistant writes up a call with a supplier. It reads the transcript first,
// then the summary, the decisions and the action items arrive one by one; a finished recap
// can go to the team. Read again starts it over.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The call is demo data.
import { computed, onBeforeUnmount, ref, watch } from "vue";
import Box from "../Box.vue";
import Button from "../Button.vue";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  phone: ["M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"],
  check: ["M20 6 9 17l-5-5"],
  sparkles: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
};
const SVG = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" } as const;

const CARD = "flex w-full min-w-0 max-w-md flex-col gap-2 bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))] from-transparent to-transparent p-2";
const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const SUMMARY = "Kopi Pagi will raise the price of house beans by 6% from January. They offered to hold this month's price if we order 40 kg before Friday.";
const DECISIONS = ["Order 40 kg of house beans this week, at today's price", "Try their new Flores single origin at the Braga counter"];
const ACTIONS = [
  { task: "Place the 40 kg order", who: "RP", name: "Rina Putri", due: "Thu" },
  { task: "Update the January menu prices", who: "BS", name: "Bayu Saputra", due: "Dec 28" },
  { task: "Book a tasting for the Flores beans", who: "DA", name: "Dewi Anggraini", due: "Fri" },
];
// What is shown, by step: reading, then the summary, each decision and each action item.
const STEPS = 1 + 1 + DECISIONS.length + ACTIONS.length;
const SKELETON = [80, 64, 72, 48, 76, 56];

const props = defineProps<{ class?: string }>();
const step = ref(0);
const sent = ref(false);

// A new part arrives every 0.9 seconds after 2 seconds of reading.
let timer: ReturnType<typeof setTimeout> | undefined;
watch(
  step,
  (n) => {
    clearTimeout(timer);
    if (n < STEPS) timer = setTimeout(() => step.value++, n === 0 ? 2000 : 900);
  },
  { immediate: true },
);
onBeforeUnmount(() => clearTimeout(timer));

const decisions = computed(() => Math.max(0, Math.min(DECISIONS.length, step.value - 2)));
const actions = computed(() => Math.max(0, Math.min(ACTIONS.length, step.value - 2 - DECISIONS.length)));
const done = computed(() => step.value >= STEPS);
const title = "text-xs font-medium text-muted-foreground";
</script>

<template>
  <Box :class="props.class ? `${CARD} ${props.class}` : CARD">
    <div class="flex items-center gap-3 px-2 pt-1">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-control border border-border bg-card text-foreground"><svg v-bind="SVG" class="size-4"><path v-for="d in ICONS.phone" :key="d" :d="d" /></svg></span>
      <div class="min-w-0 flex-1 leading-tight">
        <p class="truncate text-sm font-medium text-foreground">Supplier call recap</p>
        <p class="mt-0.5 truncate text-xs text-muted-foreground">Kopi Pagi Roasters · Phone call · 18 min</p>
      </div>
      <span class="shrink-0 text-xs text-muted-foreground">Dec 12</span>
    </div>
    <div :class="[PANEL, 'flex min-h-80 flex-col gap-4 p-4']">
      <template v-if="step === 0">
        <p class="flex items-center gap-2 text-xs text-muted-foreground"><svg v-bind="SVG" class="size-3.5 text-primary"><path v-for="d in ICONS.sparkles" :key="d" :d="d" /></svg>Reading the call transcript…</p>
        <span v-for="(w, i) in SKELETON" :key="i" class="h-2 animate-pulse rounded-full bg-muted motion-reduce:animate-none" :style="{ width: `${w}%` }" />
      </template>
      <template v-else>
        <section>
          <p :class="title">Summary</p>
          <p class="mt-1.5 text-sm leading-relaxed text-foreground">{{ SUMMARY }}</p>
        </section>
        <section v-if="decisions > 0">
          <p :class="title">Decisions</p>
          <ul class="mt-1.5 flex flex-col gap-1.5">
            <li v-for="d in DECISIONS.slice(0, decisions)" :key="d" class="flex gap-2 text-sm text-foreground"><svg v-bind="SVG" class="mt-0.5 size-4 shrink-0 text-success"><path v-for="p in ICONS.check" :key="p" :d="p" /></svg>{{ d }}</li>
          </ul>
        </section>
        <section v-if="actions > 0">
          <p :class="title">Action items</p>
          <ul class="mt-1.5 flex flex-col">
            <li v-for="a in ACTIONS.slice(0, actions)" :key="a.task" class="flex items-center gap-2.5 py-1.5 text-sm">
              <span class="size-4 shrink-0 rounded-full border border-input" />
              <span class="min-w-0 flex-1 truncate text-foreground">{{ a.task }}</span>
              <span :title="a.name" class="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-[0.625rem] font-medium text-foreground">{{ a.who }}</span>
              <span class="w-12 shrink-0 text-end text-xs text-muted-foreground">{{ a.due }}</span>
            </li>
          </ul>
        </section>
      </template>
      <div class="mt-auto flex items-center justify-between gap-3 border-t border-dashed border-border pt-3">
        <span aria-live="polite" class="text-xs text-muted-foreground">{{ done ? (sent ? "Sent to the team" : "Recap ready") : "Writing…" }}</span>
        <span class="flex gap-2">
          <Button size="sm" look="outline" variant="ghost" @click="(step = 0), (sent = false)">Read again</Button>
          <Button size="sm" :disabled="!done || sent" @click="sent = true">Send to team</Button>
        </span>
      </div>
    </div>
  </Box>
</template>
