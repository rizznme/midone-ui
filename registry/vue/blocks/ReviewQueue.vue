<script setup lang="ts">
// Review queue: the assistant sorted this week's bills and wants a yes or no on each. One bill at
// a time on a small stack: who, when, how much, the category it suggests and why. Accept or Skip
// moves on and fills the progress; List shows them all. A switch lets it file that supplier on its
// own next time.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The bills are demo data.
import { computed, ref } from "vue";
import Button from "../Button.vue";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  tag: ["M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z", "M7.5 8a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z"],
  history: ["M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", "M3 3v5h5", "M12 7v5l4 2"],
  check: ["M20 6 9 17l-5-5"],
};
const SVG = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" } as const;

const BILLS = [
  { who: "Kopi Pagi Roasters", letter: "K", tone: "bg-pending text-pending-foreground", when: "Dec 8", amount: "$184.00", category: "Supplies · Coffee", why: "Like 11 past Kopi Pagi bills" },
  { who: "PLN", letter: "P", tone: "bg-primary text-primary-foreground", when: "Dec 9", amount: "$96.40", category: "Bills · Power", why: "Every month on the 9th" },
  { who: "Toko Plastik Jaya", letter: "T", tone: "bg-danger text-danger-foreground", when: "Dec 10", amount: "$38.75", category: "Supplies · Packaging", why: "Cups and lids, like last time" },
  { who: "Susu Segar", letter: "S", tone: "bg-success text-success-foreground", when: "Dec 12", amount: "$48.00", category: "Supplies · Milk", why: "Like 9 past Susu Segar bills" },
  { who: "Gojek", letter: "G", tone: "bg-success text-success-foreground", when: "Dec 12", amount: "$12.30", category: "Delivery · Couriers", why: "A courier, like 6 others this month" },
  { who: "Indihome", letter: "I", tone: "bg-danger text-danger-foreground", when: "Dec 13", amount: "$29.90", category: "Bills · Internet", why: "Every month on the 13th" },
  { who: "Tokopedia", letter: "T", tone: "bg-success text-success-foreground", when: "Dec 13", amount: "$64.00", category: "Equipment · Small wares", why: "A milk jug and two tampers" },
  { who: "Grab", letter: "G", tone: "bg-success text-success-foreground", when: "Dec 14", amount: "$9.80", category: "Travel · Rides", why: "Like 4 past rides to the market" },
];
type Mark = "accepted" | "skipped";

const props = defineProps<{ class?: string }>();
const marks = ref<Mark[]>(["accepted", "accepted", "skipped"]);
const view = ref<"stack" | "list">("stack");
const auto = ref(false);

const at = computed(() => marks.value.length);
const b = computed(() => BILLS[at.value]);
const mark = (m: Mark) => (marks.value = [...marks.value, m]);
</script>

<template>
  <div :class="['flex w-full min-w-0 max-w-sm flex-col gap-3', props.class]">
    <div class="flex items-end justify-between gap-3">
      <div class="min-w-0 leading-tight">
        <p class="text-sm font-medium text-foreground">Sort this week's bills</p>
        <p class="mt-0.5 truncate text-xs text-muted-foreground">Café assistant · Dec 8 – 14</p>
      </div>
      <p class="shrink-0 text-xs text-muted-foreground"><span class="text-base font-medium text-foreground tabular-nums">{{ at }}</span> of {{ BILLS.length }} sorted</p>
    </div>
    <div class="flex gap-1" aria-hidden="true">
      <span v-for="(_, i) in BILLS" :key="i" :class="['h-1 flex-1 rounded-full transition-colors', i < at ? 'bg-primary' : 'bg-border']" />
    </div>
    <ul v-if="view === 'list'" class="flex flex-col rounded-box border border-border bg-card shadow-box">
      <li v-for="(x, i) in BILLS" :key="i" class="flex items-center gap-3 border-b border-border px-3.5 py-2.5 last:border-0">
        <span :class="['flex size-7 shrink-0 items-center justify-center rounded-item text-xs font-semibold', x.tone]">{{ x.letter }}</span>
        <span class="min-w-0 flex-1 leading-tight">
          <span class="block truncate text-sm text-foreground">{{ x.who }}</span>
          <span class="mt-0.5 block truncate text-xs text-muted-foreground">{{ x.category }}</span>
        </span>
        <span :class="['shrink-0 text-xs', marks[i] === 'accepted' ? 'text-success' : 'text-muted-foreground']">{{ marks[i] === "accepted" ? "Accepted" : marks[i] === "skipped" ? "Skipped" : "To sort" }}</span>
      </li>
    </ul>
    <div v-else-if="b" class="relative pb-3">
      <span aria-hidden="true" class="absolute inset-x-5 bottom-0 h-6 rounded-b-box border border-t-0 border-border bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))]" />
      <span aria-hidden="true" class="absolute inset-x-2.5 bottom-1.5 h-6 rounded-b-box border border-t-0 border-border bg-card" />
      <div class="relative flex flex-col gap-3 rounded-box border border-border bg-card p-3.5 shadow-box">
        <div class="flex items-center gap-3">
          <span :class="['flex size-9 shrink-0 items-center justify-center rounded-control text-sm font-semibold', b.tone]">{{ b.letter }}</span>
          <span class="min-w-0 flex-1 leading-tight">
            <span class="block truncate text-sm font-medium text-foreground">{{ b.who }}</span>
            <span class="mt-0.5 block text-xs text-muted-foreground">{{ b.when }} · BCA •• 4242</span>
          </span>
          <span class="shrink-0 text-lg font-medium text-foreground tabular-nums">−{{ b.amount }}</span>
        </div>
        <div class="flex flex-col gap-1.5 rounded-control bg-muted/60 px-3 py-2.5">
          <p class="text-xs text-muted-foreground">Suggested category</p>
          <p class="flex items-center gap-2 text-sm font-medium text-foreground"><svg v-bind="SVG" class="size-3.5 text-muted-foreground"><path v-for="d in ICONS.tag" :key="d" :d="d" /></svg>{{ b.category }}</p>
          <p class="flex items-center gap-2 text-xs text-muted-foreground"><svg v-bind="SVG" class="size-3.5"><path v-for="d in ICONS.history" :key="d" :d="d" /></svg>{{ b.why }}</p>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <Button size="sm" look="outline" variant="ghost" @click="mark('skipped')">Skip</Button>
          <Button size="sm" @click="mark('accepted')">Accept</Button>
        </div>
      </div>
    </div>
    <div v-else class="flex flex-col items-center gap-2 rounded-box border border-dashed border-border px-4 py-8 text-center">
      <span class="flex size-9 items-center justify-center rounded-full bg-success/12 text-success"><svg v-bind="SVG" class="size-4"><path v-for="d in ICONS.check" :key="d" :d="d" /></svg></span>
      <p class="text-sm font-medium text-foreground">All {{ BILLS.length }} bills sorted</p>
      <Button size="sm" look="text" variant="ghost" @click="marks = []">Start over</Button>
    </div>
    <label v-if="view === 'stack' && b" class="flex cursor-pointer items-center gap-3 rounded-box border border-border bg-card px-3.5 py-2.5">
      <span class="min-w-0 flex-1 leading-tight">
        <span class="block text-sm text-foreground">File {{ b.who }} as {{ b.category.split(" · ")[0] }}</span>
        <span class="mt-0.5 block text-xs text-muted-foreground">The assistant asks only when it is unsure.</span>
      </span>
      <button type="button" role="switch" aria-label="File it on its own" :aria-checked="auto" :class="['relative h-5 w-9 shrink-0 cursor-pointer rounded-full border outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring', auto ? 'border-primary bg-primary' : 'border-input bg-muted']" @click="auto = !auto">
        <span :class="['absolute top-0.5 size-3.5 rounded-full shadow-control transition-[left]', auto ? 'left-4.5 bg-primary-foreground' : 'left-0.5 bg-card dark:bg-foreground']" />
      </button>
    </label>
    <div role="tablist" aria-label="View" class="mx-auto flex rounded-full bg-muted p-0.5">
      <button v-for="v in (['stack', 'list'] as const)" :key="v" type="button" role="tab" :aria-selected="view === v" :class="['h-7 cursor-pointer rounded-full px-3.5 text-xs outline-none focus-visible:ring-3 focus-visible:ring-ring', view === v ? 'bg-card font-medium text-foreground shadow-control' : 'text-muted-foreground hover:text-foreground']" @click="view = v">{{ v === "stack" ? "One at a time" : "List" }}</button>
    </div>
  </div>
</template>
