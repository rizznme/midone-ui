<script setup lang="ts">
// Prompt improver: write a few words, and Improve turns them into a fuller prompt, written into
// the box as you watch. Undo brings your own words back.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The improved prompt is demo data.
import { computed, onBeforeUnmount, ref, watch } from "vue";
import Button from "../Button.vue";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const SPARKLES = ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"];

const START = "flyer for the winter menu";
const IMPROVED =
  "Design an A5 flyer for Midone Café's winter menu. Lead with the cold brew tonic and the caramel latte, list the four new drinks with their prices, and keep the café's warm, simple look. Add the Braga address and opening hours at the bottom, and leave room for a QR code to the menu.";

const props = defineProps<{ class?: string }>();
const text = ref(START);
const before = ref<string | null>(null); // your words while improving
const written = ref(0);

// The better prompt is written in, four characters at a time.
let timer: ReturnType<typeof setTimeout> | undefined;
watch(
  [before, written],
  () => {
    clearTimeout(timer);
    if (before.value === null || written.value >= IMPROVED.length) return;
    timer = setTimeout(() => {
      written.value = Math.min(IMPROVED.length, written.value + 4);
      text.value = IMPROVED.slice(0, written.value);
    }, 30);
  },
  { immediate: true },
);
onBeforeUnmount(() => clearTimeout(timer));

const writing = computed(() => before.value !== null && written.value < IMPROVED.length);
const typed = (e: Event) => ((text.value = (e.target as HTMLTextAreaElement).value), (before.value = null), (written.value = 0));
const undo = () => ((text.value = before.value ?? text.value), (before.value = null), (written.value = 0));
</script>

<template>
  <div :class="['flex w-full min-w-0 max-w-lg flex-col rounded-box border border-border bg-card shadow-box', props.class]">
    <textarea :value="text" :readonly="writing" rows="5" aria-label="Prompt" placeholder="Describe what you want" class="block w-full resize-none bg-transparent px-4 pt-3.5 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground" @input="typed" />
    <div class="flex items-center gap-2 px-3 pt-1 pb-3">
      <span class="min-w-0 flex-1 truncate ps-1 text-xs text-muted-foreground">{{ writing ? "Improving…" : before !== null ? "Improved: more to go on" : "A few words is enough" }}</span>
      <Button v-if="before !== null && !writing" size="sm" look="text" variant="ghost" @click="undo">Undo</Button>
      <Button size="sm" look="outline" variant="ghost" :disabled="!text.trim() || before !== null" @click="(before = text), (written = 0)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="text-primary"><path v-for="d in SPARKLES" :key="d" :d="d" /></svg>
        Improve
      </Button>
    </div>
  </div>
</template>
