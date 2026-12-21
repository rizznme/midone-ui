<script setup lang="ts">
// Plain reply: a stiff reply to a customer, rewritten in plain words a phrase at a time. Each
// stiff phrase fades out and its plain one comes in, marked; Show original brings back the
// first draft, and Rewrite again replays it.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The reply is demo data.
import { computed, onBeforeUnmount, ref, watch } from "vue";
import Box from "../Box.vue";
import Button from "../Button.vue";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const SPARKLES = ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"];

const CARD = "flex w-full min-w-0 max-w-md flex-col gap-2 bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))] from-transparent to-transparent p-2";
const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
// The reply, in pieces: plain text, or a stiff phrase with its plain one.
const REPLY: (string | [string, string])[] = [
  ["We regret to inform you that", "Sorry,"],
  " your refund ",
  ["cannot be processed until", "goes out as soon as"],
  " the cups ",
  ["have been received at", "reach"],
  " our Braga café. ",
  ["Please utilize", "Please use"],
  " the courier label in this email. Refunds ",
  ["are typically disbursed within", "usually arrive in"],
  " 3 to 5 working days.",
];
const EDITS = REPLY.filter((p) => typeof p !== "string").length;
// Each piece with the number of its edit (counted from 1), plain text with 0.
const PIECES = REPLY.reduce<{ part: string | [string, string]; edit: number }[]>((all, part) => [...all, { part, edit: typeof part === "string" ? 0 : all.filter((p) => p.edit).length + 1 }], []);

const props = defineProps<{ class?: string }>();
const done = ref(0); // edits made so far
const original = ref(false);

// One edit every 0.8 seconds, after a second's pause.
let timer: ReturnType<typeof setTimeout> | undefined;
watch(
  done,
  (n) => {
    clearTimeout(timer);
    if (n < EDITS) timer = setTimeout(() => done.value++, n === 0 ? 1000 : 800);
  },
  { immediate: true },
);
onBeforeUnmount(() => clearTimeout(timer));
const status = computed(() => (original.value ? "The first draft" : `${done.value} of ${EDITS} phrases plainer`));
</script>

<template>
  <Box :class="props.class ? `${CARD} ${props.class}` : CARD">
    <div class="flex items-center gap-3 px-2 pt-1">
      <div class="min-w-0 flex-1 leading-tight">
        <p class="truncate text-sm font-medium text-foreground">Reply to Ayu Lestari</p>
        <p class="mt-0.5 truncate text-xs text-muted-foreground">Re: Refund for order #2041</p>
      </div>
      <span class="flex shrink-0 items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-3.5"><path v-for="d in SPARKLES" :key="d" :d="d" /></svg>
        Plain words
      </span>
    </div>
    <div :class="[PANEL, 'flex flex-col gap-3 p-4 text-sm leading-relaxed text-foreground']">
      <p>Hi Ayu,</p>
      <p><template v-for="(p, i) in PIECES" :key="i"><template v-if="typeof p.part === 'string'">{{ p.part }}</template><mark v-else-if="!original && p.edit <= done" class="rounded-[3px] bg-primary/12 px-0.5 text-foreground">{{ p.part[1] }}</mark><span v-else :class="!original && 'text-muted-foreground'">{{ p.part[0] }}</span></template></p>
      <p>Dewi, Midone Café</p>
      <div class="mt-1 flex items-center justify-between gap-3 border-t border-dashed border-border pt-3">
        <span aria-live="polite" class="text-xs text-muted-foreground tabular-nums">{{ status }}</span>
        <span class="flex gap-2">
          <Button size="sm" look="outline" variant="ghost" :disabled="done < EDITS" @click="original = !original">{{ original ? "Show edits" : "Show original" }}</Button>
          <Button size="sm" look="outline" variant="ghost" :disabled="done < EDITS" @click="(done = 0), (original = false)">Rewrite again</Button>
        </span>
      </div>
    </div>
  </Box>
</template>
