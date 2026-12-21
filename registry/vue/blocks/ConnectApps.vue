<script setup lang="ts">
// Connect apps: the assistant's prompt box, with a strip under it that offers to connect the
// café's apps. Connect links them one by one along a line drawn across the top of the box;
// the × puts the strip away.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The apps are demo data.
import { computed, onBeforeUnmount, ref, watch } from "vue";
import Button from "../Button.vue";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  plus: ["M5 12h14", "M12 5v14"],
  cube: ["M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z", "m3.3 7 8.7 5 8.7-5", "M12 22V12"],
  chevron: ["m6 9 6 6 6-6"],
  mic: ["M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", "M19 10v2a7 7 0 0 1-14 0v-2", "M12 19v3"],
  up: ["m5 12 7-7 7 7", "M12 19V5"],
  x: ["M18 6 6 18", "m6 6 12 12"],
  check: ["M20 6 9 17l-5-5"],
};
const SVG = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" } as const;

// A round icon button drawn with the tokens (the same in every stack).
const ROUND = "inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring disabled:cursor-default disabled:opacity-50";

const APPS = [
  { name: "WhatsApp", letter: "W", tone: "bg-success text-success-foreground" },
  { name: "GoFood", letter: "G", tone: "bg-danger text-danger-foreground" },
  { name: "Google Sheets", letter: "S", tone: "bg-primary text-primary-foreground" },
  { name: "Instagram", letter: "I", tone: "bg-pending text-pending-foreground" },
];

const props = defineProps<{ class?: string }>();
const text = ref("");
// How many apps are linked; null before Connect is pressed.
const linked = ref<number | null>(null);
const open = ref(true);

// Connect links one app every half second, then stops.
let timer: ReturnType<typeof setTimeout> | undefined;
watch(linked, (n) => {
  clearTimeout(timer);
  if (n === null || n >= APPS.length) return;
  timer = setTimeout(() => (linked.value = n + 1), 500);
});
onBeforeUnmount(() => clearTimeout(timer));

const message = computed(() =>
  linked.value === null ? `Connect ${APPS[0].name}, ${APPS[1].name} and ${APPS.length - 2} more` : linked.value === APPS.length ? `${APPS.length} apps connected` : `Connecting ${APPS[linked.value].name}…`,
);
</script>

<template>
  <div :class="['flex w-full min-w-0 max-w-lg flex-col', props.class]">
    <div class="relative overflow-hidden rounded-box border border-border bg-card shadow-box">
      <span aria-hidden="true" class="absolute inset-x-0 top-0 h-0.5 origin-left bg-primary transition-transform duration-500" :style="{ transform: `scaleX(${(linked ?? 0) / APPS.length})` }" />
      <textarea v-model="text" rows="2" aria-label="Message" placeholder="Ask the café assistant, or @ an agent" class="block w-full resize-none bg-transparent px-4 pt-3.5 text-sm text-foreground outline-none placeholder:text-muted-foreground" />
      <div class="flex items-center gap-1.5 px-3 pb-3">
        <button type="button" aria-label="Attach" :class="ROUND"><svg v-bind="SVG" class="size-4"><path v-for="d in ICONS.plus" :key="d" :d="d" /></svg></button>
        <button type="button" class="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-control px-2.5 text-xs text-foreground outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring"><svg v-bind="SVG" class="size-3.5"><path v-for="d in ICONS.cube" :key="d" :d="d" /></svg>Auto<svg v-bind="SVG" class="size-3.5 text-muted-foreground"><path v-for="d in ICONS.chevron" :key="d" :d="d" /></svg></button>
        <span class="flex-1" />
        <button type="button" aria-label="Talk" :class="ROUND"><svg v-bind="SVG" class="size-4"><path v-for="d in ICONS.mic" :key="d" :d="d" /></svg></button>
        <button type="button" aria-label="Send" :disabled="!text.trim()" :class="[ROUND, text.trim() && 'border-primary bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground']" @click="text = ''">
          <svg v-bind="SVG" class="size-4"><path v-for="d in ICONS.up" :key="d" :d="d" /></svg>
        </button>
      </div>
    </div>
    <div v-if="open" class="mx-3 flex items-center gap-3 rounded-b-box border border-t-0 border-border bg-[color-mix(in_oklab,var(--color-card)_96%,var(--color-foreground))] py-2 ps-3 pe-2 text-xs">
      <span class="flex shrink-0">
        <span v-for="(app, i) in APPS" :key="app.name" :title="app.name" :class="['relative -ms-1 flex size-5 items-center justify-center rounded-full text-[0.625rem] font-semibold ring-2 ring-card first:ms-0', app.tone]">{{ app.letter }}<span v-if="linked !== null && i < linked" class="absolute -end-1 -bottom-1 flex size-3 items-center justify-center rounded-full bg-success text-success-foreground ring-2 ring-card"><svg v-bind="SVG" class="size-2"><path v-for="d in ICONS.check" :key="d" :d="d" /></svg></span></span>
      </span>
      <span aria-live="polite" class="min-w-0 flex-1 truncate text-muted-foreground">{{ message }}</span>
      <Button v-if="linked === null" size="sm" look="text" variant="ghost" @click="linked = 0">Connect apps</Button>
      <button type="button" aria-label="Hide" class="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring" @click="open = false">
        <svg v-bind="SVG" class="size-3.5"><path v-for="d in ICONS.x" :key="d" :d="d" /></svg>
      </button>
    </div>
  </div>
</template>
