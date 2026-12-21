<script setup lang="ts">
// Usage limit: how many messages are left in the current window, when it resets, and a lighter
// model to switch to when the heavy one runs low. The reset clock counts down; picking a model
// shows what is left on it.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The plan is demo data.
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import Box from "../Box.vue";
import Button from "../Button.vue";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  timer: ["M10 2h4", "M12 14l3-3", "M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"],
  zap: ["M13 2 3 14h9l-1 8 10-12h-9l1-8z"],
  deep: ["M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z", "m6.08 9.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59"],
  auto: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
  swift: ["M13 2 3 14h9l-1 8 10-12h-9l1-8z"],
};
const SVG = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" } as const;

const CARD = "flex w-full min-w-0 max-w-xs flex-col gap-2 bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))] from-transparent to-transparent p-2";
const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const MODELS = [
  { id: "deep", name: "Deep", text: "Long, careful answers", left: 12, of: 45 },
  { id: "auto", name: "Auto", text: "Everyday questions", left: 94, of: 150 },
  { id: "swift", name: "Swift", text: "Quick replies", left: 259, of: 400 },
] as const;
const LOW = 0.3; // under this share left, the model is running low
const clock = (s: number) => `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

const props = defineProps<{ class?: string }>();
const model = ref<(typeof MODELS)[number]["id"]>("deep");
const reset = ref(6129); // seconds until the window resets

let timer: ReturnType<typeof setInterval> | undefined;
onMounted(() => (timer = setInterval(() => (reset.value = Math.max(0, reset.value - 1)), 1000)));
onBeforeUnmount(() => clearInterval(timer));

const m = computed(() => MODELS.find((x) => x.id === model.value)!);
const low = computed(() => m.value.left / m.value.of < LOW);
</script>

<template>
  <Box :class="props.class ? `${CARD} ${props.class}` : CARD">
    <div class="flex flex-col gap-2.5 px-4 pt-2 pb-1">
      <div class="flex items-center justify-between gap-3 text-xs">
        <p :class="['flex items-center gap-1.5 font-medium', low ? 'text-pending' : 'text-muted-foreground']">
          <span v-if="low" class="size-1.5 rounded-full bg-pending" />
          {{ low ? "Running low" : "Usage" }}
        </p>
        <p class="flex items-center gap-1 text-muted-foreground tabular-nums">
          <svg v-bind="SVG" class="size-3.5"><path v-for="d in ICONS.timer" :key="d" :d="d" /></svg>
          {{ `Resets in ${clock(reset)}` }}
        </p>
      </div>
      <p class="flex items-baseline gap-1.5">
        <span class="text-3xl font-semibold tracking-tight text-foreground tabular-nums">{{ m.left }}</span>
        <span class="text-sm text-muted-foreground">{{ `of ${m.of} ${m.name} messages left` }}</span>
      </p>
      <div class="h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true">
        <div :class="['h-full rounded-full border transition-[width] duration-500', low ? 'border-pending/90 bg-pending/40' : 'border-primary/90 bg-primary/40']" :style="{ width: `${(m.left / m.of) * 100}%` }" />
      </div>
    </div>
    <div :class="[PANEL, 'flex flex-col p-1.5']">
      <p class="px-2.5 pt-1.5 pb-1 text-xs text-muted-foreground">Switch to a lighter model</p>
      <div role="radiogroup" aria-label="Model" class="flex flex-col">
        <button v-for="x in MODELS" :key="x.id" type="button" role="radio" :aria-checked="x.id === model" :class="['flex w-full cursor-pointer items-center gap-3 rounded-item px-2.5 py-2 text-start outline-none focus-visible:ring-3 focus-visible:ring-ring', x.id === model ? 'bg-accent' : 'hover:bg-accent']" @click="model = x.id">
          <span class="flex size-7 shrink-0 items-center justify-center rounded-item border border-border bg-muted/40 text-foreground"><svg v-bind="SVG" class="size-3.5"><path v-for="d in ICONS[x.id]" :key="d" :d="d" /></svg></span>
          <span class="min-w-0 flex-1 leading-tight"><span class="block text-sm font-medium text-foreground">{{ x.name }}</span><span class="mt-0.5 block text-xs text-muted-foreground">{{ x.text }}</span></span>
          <span class="text-xs text-muted-foreground tabular-nums">{{ x.left }} left</span>
          <span :class="['flex size-4 shrink-0 items-center justify-center rounded-full border', x.id === model ? 'border-primary bg-primary' : 'border-input']"><span v-if="x.id === model" class="size-1.5 rounded-full bg-primary-foreground" /></span>
        </button>
      </div>
      <div class="mt-1 flex items-center justify-between gap-3 border-t border-dashed border-border px-2.5 pt-2.5 pb-1">
        <span class="text-xs text-muted-foreground">Free plan</span>
        <Button size="sm"><svg v-bind="SVG" class="size-3.5"><path v-for="d in ICONS.zap" :key="d" :d="d" /></svg>Upgrade</Button>
      </div>
    </div>
  </Box>
</template>
