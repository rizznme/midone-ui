<script setup lang="ts">
// Source quote: a sentence from the assistant with a numbered source chip after it. The chip opens
// the source as a card: what it is, when it came in, and the line the answer was taken from, with
// the part it used marked.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The source is demo data.
import { ref } from "vue";
import Box from "../Box.vue";

const CARD = "flex w-full min-w-0 max-w-sm flex-col gap-3 p-4";
const QUOTE = { before: "Oat milk, 1 litre cartons: ", marked: "$2.40 each from 20 cartons, delivered Tuesdays and Fridays.", after: " Invoices are due in 14 days." };

const props = defineProps<{ class?: string }>();
const open = ref(true);
</script>

<template>
  <Box :class="props.class ? `${CARD} ${props.class}` : CARD">
    <p class="text-sm leading-relaxed text-foreground">
      Susu Segar charges $2.40 a litre once you take 20 cartons, and they come twice a week.{{ " " }}<button type="button" :aria-expanded="open" aria-label="Source 1, Susu Segar price list" :class="['inline-flex h-5 cursor-pointer items-center gap-1 rounded-full border px-1.5 align-[0.0625rem] text-[0.6875rem] font-medium tabular-nums outline-none focus-visible:ring-3 focus-visible:ring-ring', open ? 'border-primary/30 bg-primary/10 text-primary' : 'border-border bg-muted/60 text-muted-foreground hover:text-foreground']" @click="open = !open">1<span class="font-normal">sususegar.id</span></button>
    </p>
    <div v-if="open" class="flex flex-col gap-3 rounded-control border border-border bg-card p-3.5 shadow-control">
      <div class="flex items-center gap-3">
        <span class="flex size-8 shrink-0 items-center justify-center rounded-item bg-success text-xs font-semibold text-success-foreground">S</span>
        <span class="min-w-0 leading-tight">
          <span class="block truncate text-sm font-medium text-foreground">Susu Segar price list</span>
          <span class="mt-0.5 block text-xs text-muted-foreground">PDF · received Dec 9</span>
        </span>
      </div>
      <blockquote class="border-s-2 border-primary/40 ps-3 text-sm leading-relaxed text-muted-foreground">{{ QUOTE.before }}<mark class="rounded-[0.1875rem] bg-primary/12 px-0.5 text-foreground">{{ QUOTE.marked }}</mark>{{ QUOTE.after }}</blockquote>
    </div>
  </Box>
</template>
