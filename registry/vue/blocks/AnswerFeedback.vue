<script setup lang="ts">
// Answer feedback: the actions under a reply, and what happens on a thumbs down. It opens a small
// form: a few reasons to pick, a note, and Send. Sending thanks you and closes it; a thumbs up
// just thanks you.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The reply is demo data.
import { ref } from "vue";
import Box from "../Box.vue";
import Button from "../Button.vue";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  copy: ["M8 8h12v12H8z", "M4 16V4h12"],
  retry: ["M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", "M3 3v5h5"],
  up: ["M7 10v12", "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"],
  down: ["M17 14V2", "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"],
  close: ["M18 6 6 18", "m6 6 12 12"],
  check: ["M20 6 9 17l-5-5"],
};
const SVG = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" } as const;

const CARD = "flex w-full min-w-0 max-w-md flex-col gap-3 p-4";
const REASONS = ["Wrong numbers", "Out of date", "Too long", "Missed the point"];
const ACTION = "flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring aria-pressed:text-primary";

const props = defineProps<{ class?: string }>();
const vote = ref<"up" | "down" | null>("down");
const open = ref(true);
const reasons = ref<string[]>(["Out of date"]);
const note = ref("");
const thanked = ref(false);

const down = () => (vote.value === "down" ? ((vote.value = null), (open.value = false)) : ((vote.value = "down"), (open.value = true), (thanked.value = false)));
const up = () => ((thanked.value = vote.value !== "up"), (vote.value = vote.value === "up" ? null : "up"), (open.value = false));
const pick = (r: string) => (reasons.value = reasons.value.includes(r) ? reasons.value.filter((x) => x !== r) : [...reasons.value, r]);
const send = () => ((open.value = false), (thanked.value = true), (reasons.value = []), (note.value = ""));
</script>

<template>
  <Box :class="props.class ? `${CARD} ${props.class}` : CARD">
    <p class="text-sm leading-relaxed text-foreground">Two supplier bills are overdue, Kopi Pagi and Susu Segar. I drafted a reminder for each.</p>
    <div class="-ms-1.5 flex items-center gap-0.5">
      <button type="button" aria-label="Copy" :class="ACTION"><svg v-bind="SVG" class="size-3.5"><path v-for="d in ICONS.copy" :key="d" :d="d" /></svg></button>
      <button type="button" aria-label="Write it again" :class="ACTION"><svg v-bind="SVG" class="size-3.5"><path v-for="d in ICONS.retry" :key="d" :d="d" /></svg></button>
      <button type="button" aria-label="Good answer" :aria-pressed="vote === 'up'" :class="ACTION" @click="up"><svg v-bind="SVG" class="size-3.5"><path v-for="d in ICONS.up" :key="d" :d="d" /></svg></button>
      <button type="button" aria-label="Bad answer" :aria-pressed="vote === 'down'" :aria-expanded="open" :class="ACTION" @click="down"><svg v-bind="SVG" class="size-3.5"><path v-for="d in ICONS.down" :key="d" :d="d" /></svg></button>
      <span v-if="thanked" class="ms-2 flex items-center gap-1 text-xs text-muted-foreground"><svg v-bind="SVG" class="size-3.5 text-success"><path v-for="d in ICONS.check" :key="d" :d="d" /></svg>Thanks, noted</span>
    </div>
    <div v-if="open" class="flex flex-col gap-3 rounded-control border border-border bg-card p-3.5 shadow-control">
      <div class="flex items-center justify-between gap-3">
        <p class="text-sm font-medium text-foreground">What was off?</p>
        <button type="button" aria-label="Close" class="-me-1 flex size-6 cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring" @click="open = false"><svg v-bind="SVG" class="size-3.5"><path v-for="d in ICONS.close" :key="d" :d="d" /></svg></button>
      </div>
      <div class="flex flex-wrap gap-1.5">
        <button v-for="r in REASONS" :key="r" type="button" :aria-pressed="reasons.includes(r)" class="h-7 cursor-pointer rounded-full border border-border px-2.5 text-xs text-foreground outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring aria-pressed:border-primary/30 aria-pressed:bg-primary/10 aria-pressed:text-primary" @click="pick(r)">{{ r }}</button>
      </div>
      <textarea v-model="note" rows="3" aria-label="Details" placeholder="Anything else? (optional)" class="block w-full resize-none rounded-control border border-input bg-transparent px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-ring" />
      <div class="flex justify-end gap-2">
        <Button size="sm" look="outline" variant="ghost" @click="open = false">Cancel</Button>
        <Button size="sm" :disabled="!reasons.length && !note.trim()" @click="send">Send</Button>
      </div>
    </div>
  </Box>
</template>
