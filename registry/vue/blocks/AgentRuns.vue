<script setup lang="ts">
// Agents at work: the assistants' runs at the café, live. Timers roll while a run works, a new
// one slides in at the top, finished ones settle with a check, and a payment stops to wait on
// you until it is approved. Filter by all, yours, or the ones to approve.
//
// A block: Midone UI components (Box, Button, Badge) and the card look of the Midone
// templates, put together as a piece of a screen. It lives next to the components it uses
// (blocks/ in the components' folder). The runs below are a scripted demo that loops; feed it
// your own runs instead.
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import Badge from "../Badge.vue";
import Box from "../Box.vue";
import Button from "../Button.vue";

type Status = "working" | "waiting" | "done";
type Run = { id: string; title: string; agent: string; where: string; icon: keyof typeof ICONS; mine: boolean; status: Status; seconds: number; asks?: string };

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  activity: ["M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"],
  package: ["M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z", "M12 22V12", "m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"],
  message: ["M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"],
  receipt: ["M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", "M12 17.5v-11"],
  pen: ["M12 20h9", "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"],
  check: ["M20 6 9 17l-5-5"],
};

// The card look of the Midone templates: a tinted card, a white panel inside, and the small
// segmented switch of a card's header.
const CARD = "flex w-full min-w-0 max-w-md flex-col gap-2 bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))] from-transparent to-transparent p-2";
const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const SEGMENTS = "flex rounded-control border border-border p-[3px]";
const SEGMENT =
  "grid h-6 flex-auto cursor-pointer place-items-center gap-1.5 rounded-item px-2 text-xs whitespace-nowrap text-muted-foreground transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring hover:text-foreground aria-selected:bg-card aria-selected:font-medium aria-selected:text-foreground aria-selected:shadow-control aria-selected:ring-1 aria-selected:ring-input dark:aria-selected:bg-input";

const START: Run[] = [
  { id: "beans", title: "Restock espresso beans", agent: "Ordering agent", where: "Kopi Pagi Roasters", icon: "package", mine: true, status: "working", seconds: 48 },
  { id: "reviews", title: "Reply to 3 new reviews", agent: "Support agent", where: "Google reviews", icon: "message", mine: false, status: "working", seconds: 131 },
  { id: "till", title: "Close yesterday's till", agent: "Finance agent", where: "Braga café", icon: "receipt", mine: false, status: "done", seconds: 44 },
];
const NEW_RUN: Run = { id: "menu", title: "Draft Saturday's menu post", agent: "Writer agent", where: "Instagram", icon: "pen", mine: true, status: "working", seconds: 0 };
// The script, by second: what happens to which run. It starts over at LOOP.
const LOOP = 28;
const SCRIPT: Record<number, (runs: Run[]) => Run[]> = {
  3: (runs) => [NEW_RUN, ...runs],
  7: (runs) => set(runs, "reviews", { status: "done" }),
  10: (runs) => set(runs, "beans", { status: "waiting", asks: "Pay Kopi Pagi $412.50" }),
  16: (runs) => (find(runs, "beans")?.status === "waiting" ? approve(runs) : runs),
  20: (runs) => set(runs, "beans", { status: "done" }),
  23: (runs) => set(runs, "menu", { status: "done" }),
};
const set = (runs: Run[], id: string, change: Partial<Run>) => runs.map((r) => (r.id === id ? { ...r, ...change } : r));
const find = (runs: Run[], id: string) => runs.find((r) => r.id === id);
const approve = (runs: Run[]) => set(runs, "beans", { status: "working", asks: undefined });
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

const FILTERS = [
  { id: "all", label: "All", keep: () => true },
  { id: "mine", label: "Mine", keep: (r: Run) => r.mine },
  { id: "waiting", label: "To approve", keep: (r: Run) => r.status === "waiting" },
] as const;

const props = defineProps<{ class?: string }>();
const runs = ref<Run[]>(START);
const filter = ref<(typeof FILTERS)[number]["id"]>("all");
let seen = new Set(START.map((r) => r.id));

// One tick a second: working runs count up, and the script moves the runs along.
let timer: ReturnType<typeof setInterval> | undefined;
onMounted(() => {
  let t = 0;
  timer = setInterval(() => {
    t = (t + 1) % LOOP;
    if (t === 0) {
      seen = new Set(START.map((r) => r.id));
      runs.value = START;
      return;
    }
    const counted = runs.value.map((r) => (r.status === "working" ? { ...r, seconds: r.seconds + 1 } : r));
    runs.value = (SCRIPT[t] ?? ((r: Run[]) => r))(counted);
  }, 1000);
});
onBeforeUnmount(() => clearInterval(timer));

// A run that was not there before slides in from above (unless motion is reduced).
const arrive = (id: string, el: unknown) => {
  if (!(el instanceof HTMLElement) || seen.has(id)) return;
  seen.add(id);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.animate([{ opacity: 0, transform: "translateY(-0.5rem)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
};

const working = computed(() => runs.value.filter((r) => r.status === "working").length);
const shown = computed(() => runs.value.filter(FILTERS.find((f) => f.id === filter.value)!.keep));
</script>

<template>
  <Box :class="props.class ? `${CARD} ${props.class}` : CARD">
    <div class="flex items-center gap-3 px-2 pt-1">
      <span class="flex size-9 shrink-0 items-center justify-center rounded-control border border-border bg-card text-foreground">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-4"><path v-for="d in ICONS.activity" :key="d" :d="d" /></svg>
      </span>
      <div class="min-w-0 flex-1 leading-tight">
        <p class="text-sm font-medium text-foreground">Agents at work</p>
        <p class="mt-0.5 text-xs text-muted-foreground" aria-live="polite">{{ working ? `${working} working` : "All done" }}</p>
      </div>
    </div>
    <div role="tablist" aria-label="Show" :class="`${SEGMENTS} mx-1`">
      <button v-for="f in FILTERS" :key="f.id" type="button" role="tab" :aria-selected="filter === f.id" :class="SEGMENT" @click="filter = f.id">
        <span class="flex items-center gap-1.5">{{ f.label }}<span class="text-muted-foreground tabular-nums">{{ runs.filter(f.keep).length }}</span></span>
      </button>
    </div>
    <ul :class="`${PANEL} flex min-h-52 flex-col p-1.5`">
      <li v-for="r in shown" :key="r.id" :ref="(el) => arrive(r.id, el)" class="flex items-center gap-3 rounded-item px-2.5 py-2.5">
        <span :class="['flex size-9 shrink-0 items-center justify-center rounded-control border border-border bg-muted/40', r.status === 'done' ? 'text-muted-foreground' : 'text-foreground']">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-4"><path v-for="d in ICONS[r.icon]" :key="d" :d="d" /></svg>
        </span>
        <span class="min-w-0 flex-1 leading-tight">
          <span :class="['block truncate text-sm', r.status === 'done' ? 'text-muted-foreground' : 'font-medium text-foreground']">{{ r.title }}</span>
          <span v-if="r.status === 'waiting'" class="mt-1 block truncate text-xs font-medium text-pending">{{ r.asks }}</span>
          <span v-else class="mt-1 block truncate text-xs text-muted-foreground">{{ r.agent }} · {{ r.where }}</span>
        </span>
        <span v-if="r.status === 'waiting'" class="flex shrink-0 items-center gap-2">
          <Badge variant="pending" look="outline" class="max-sm:hidden">Needs you</Badge>
          <Button size="sm" @click="runs = approve(runs)">Approve</Button>
        </span>
        <span v-else class="flex shrink-0 items-center gap-2.5 text-xs text-muted-foreground tabular-nums">
          {{ clock(r.seconds) }}
          <svg v-if="r.status === 'done'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-4 text-success"><path v-for="d in ICONS.check" :key="d" :d="d" /></svg>
          <span v-else role="status" aria-label="Working" class="size-4 animate-spin rounded-full border-2 border-primary/20 border-t-primary motion-reduce:animate-none" />
        </span>
      </li>
      <li v-if="shown.length === 0" class="grid flex-1 place-items-center text-sm text-muted-foreground">Nothing here right now.</li>
    </ul>
  </Box>
</template>
