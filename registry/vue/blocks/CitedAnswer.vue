<script setup lang="ts">
// Cited answer: the assistant's answer with where it came from. Under it a row of the sources'
// badges and their count; the count opens the list of sources, each with where it lives.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The answer is demo data.
import { ref } from "vue";
import Box from "../Box.vue";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  sparkles: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
  chevron: ["m6 9 6 6 6-6"],
};
const SVG = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" } as const;

const CARD = "flex w-full min-w-0 max-w-md flex-col gap-3 p-4";
const ANSWER = "For oat milk under $3 a litre, Susu Segar is the better pick. Kopi Pagi is a little cheaper, but Susu Segar delivers twice a week, which suits the Dago café.";
const SOURCES = [
  { letter: "S", tone: "bg-success text-success-foreground", title: "Susu Segar price list", where: "sususegar.id" },
  { letter: "K", tone: "bg-pending text-pending-foreground", title: "Kopi Pagi December prices", where: "kopipagi.id" },
  { letter: "G", tone: "bg-primary text-primary-foreground", title: "Supplier notes", where: "Google Sheets" },
  { letter: "I", tone: "bg-muted-foreground text-background", title: "Invoice #1182, Susu Segar", where: "Finance" },
  { letter: "W", tone: "bg-success text-success-foreground", title: "Chat with Ani at Susu Segar", where: "WhatsApp" },
];

const props = defineProps<{ class?: string }>();
const open = ref(false);
</script>

<template>
  <Box :class="props.class ? `${CARD} ${props.class}` : CARD">
    <p class="flex items-center gap-2 text-xs text-muted-foreground"><svg v-bind="SVG" class="size-3.5 text-primary"><path v-for="d in ICONS.sparkles" :key="d" :d="d" /></svg>Café assistant · Suppliers</p>
    <p class="text-sm leading-relaxed text-foreground">{{ ANSWER }}</p>
    <button type="button" :aria-expanded="open" class="flex w-fit cursor-pointer items-center gap-2.5 rounded-full py-1 ps-1 pe-2.5 text-xs text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring" @click="open = !open">
      <span class="flex"><span v-for="s in SOURCES.slice(0, 3)" :key="s.title" :class="['-ms-1.5 flex size-5 items-center justify-center rounded-full text-[0.625rem] font-semibold ring-2 ring-card first:ms-0', s.tone]">{{ s.letter }}</span></span>
      {{ SOURCES.length }} sources
      <svg v-bind="SVG" :class="['size-3.5 transition-transform', open && 'rotate-180']"><path v-for="d in ICONS.chevron" :key="d" :d="d" /></svg>
    </button>
    <ol v-if="open" class="flex flex-col rounded-control border border-border">
      <li v-for="(s, i) in SOURCES" :key="s.title" class="flex items-center gap-3 border-b border-border px-3 py-2 last:border-0">
        <span class="w-3 shrink-0 text-xs text-muted-foreground tabular-nums">{{ i + 1 }}</span>
        <span :class="['flex size-5 shrink-0 items-center justify-center rounded-full text-[0.625rem] font-semibold', s.tone]">{{ s.letter }}</span>
        <span class="min-w-0 flex-1 truncate text-sm text-foreground">{{ s.title }}</span>
        <span class="shrink-0 text-xs text-muted-foreground">{{ s.where }}</span>
      </li>
    </ol>
  </Box>
</template>
