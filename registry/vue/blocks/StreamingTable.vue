<script setup lang="ts">
// Streaming table: the assistant builds a table as it reads. Rows arrive one by one under a
// placeholder row, the count says how far it is, and the finished table copies as CSV.
// Build again replays it.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The orders are demo data.
import { computed, onBeforeUnmount, ref, watch } from "vue";
import Box from "../Box.vue";
import Button from "../Button.vue";

const CARD = "flex w-full min-w-0 max-w-lg flex-col gap-2 bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))] from-transparent to-transparent p-2";
const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const ROWS = [
  { order: "#2087", customer: "Mei Lin", courier: "GoFood", total: "$24.50" },
  { order: "#2088", customer: "Kevin Wu", courier: "Own rider", total: "$13.80" },
  { order: "#2091", customer: "Grace Tan", courier: "GrabFood", total: "$31.20" },
  { order: "#2094", customer: "Tom Becker", courier: "Own rider", total: "$9.90" },
  { order: "#2096", customer: "Hana Suzuki", courier: "GoFood", total: "$18.40" },
  { order: "#2099", customer: "Ayu Lestari", courier: "GrabFood", total: "$42.00" },
];
const COLS = ["Order", "Customer", "Courier", "Total"] as const;
const CELL = "px-3 py-2.5";
const SKELETON = [40, 60, 50, 30];

const props = defineProps<{ class?: string }>();
const shown = ref(0);
const copied = ref(false);

// A row every 0.7 seconds after a second's start.
let timer: ReturnType<typeof setTimeout> | undefined;
watch(
  shown,
  (n) => {
    clearTimeout(timer);
    if (n < ROWS.length) timer = setTimeout(() => shown.value++, n === 0 ? 1000 : 700);
  },
  { immediate: true },
);
onBeforeUnmount(() => clearTimeout(timer));

const done = computed(() => shown.value >= ROWS.length);
const copy = () => {
  const csv = [COLS.join(","), ...ROWS.map((r) => [r.order, r.customer, r.courier, r.total].join(","))].join("\n");
  navigator.clipboard?.writeText(csv).catch(() => {});
  copied.value = true;
};
</script>

<template>
  <Box :class="props.class ? `${CARD} ${props.class}` : CARD">
    <div class="flex items-center gap-3 px-2 pt-1">
      <div class="min-w-0 flex-1 leading-tight">
        <p class="truncate text-sm font-medium text-foreground">Orders to deliver today</p>
        <p aria-live="polite" class="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums"><span :class="['size-1.5 rounded-full', done ? 'bg-success' : 'animate-pulse bg-primary motion-reduce:animate-none']" />{{ done ? `${ROWS.length} rows` : `${shown} of ${ROWS.length} rows` }}</p>
      </div>
      <span class="flex gap-2">
        <Button size="sm" look="text" variant="ghost" :disabled="!done" @click="(shown = 0), (copied = false)">Build again</Button>
        <Button size="sm" look="outline" variant="ghost" :disabled="!done" @click="copy">{{ copied ? "Copied" : "Copy as CSV" }}</Button>
      </span>
    </div>
    <div :class="[PANEL, 'overflow-x-auto']">
      <table class="w-full min-w-[26rem] text-sm">
        <thead>
          <tr class="border-b border-border text-xs text-muted-foreground">
            <th v-for="c in COLS" :key="c" :class="[CELL, 'text-start font-medium last:text-end']">{{ c }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in ROWS.slice(0, shown)" :key="r.order" class="border-b border-border last:border-0">
            <td :class="[CELL, 'font-medium text-foreground']">{{ r.order }}</td>
            <td :class="[CELL, 'text-foreground']">{{ r.customer }}</td>
            <td :class="[CELL, 'text-muted-foreground']">{{ r.courier }}</td>
            <td :class="[CELL, 'text-end text-foreground tabular-nums']">{{ r.total }}</td>
          </tr>
          <tr v-if="!done">
            <td v-for="(w, i) in SKELETON" :key="i" :class="CELL"><span :class="['block h-2 animate-pulse rounded-full bg-muted motion-reduce:animate-none', i === 3 && 'ms-auto']" :style="{ width: `${w}%` }" /></td>
          </tr>
        </tbody>
      </table>
    </div>
  </Box>
</template>
