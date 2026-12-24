<script setup lang="ts">
import { cn } from "./cn";

// @midone-classes timeline (written by npm run sync from spec/timeline.js: change them there)
const classes = {
  list: "grid",
  item: "group grid grid-cols-[0.75rem_minmax(0,1fr)] gap-x-4",
  marker: "flex flex-col items-center",
  dot: "mt-1.5 size-2.5 shrink-0 rounded-full ring-4",
  variant: {
    primary: "bg-primary ring-primary/15",
    secondary: "bg-secondary ring-secondary/15",
    success: "bg-success ring-success/15",
    danger: "bg-danger ring-danger/15",
    pending: "bg-pending ring-pending/15",
    warning: "bg-warning ring-warning/15",
  },
  line: "mt-2 w-px flex-1 bg-border group-last:hidden",
  body: "grid gap-0.5 pb-5 group-last:pb-0",
  title: "font-medium text-foreground",
  description: "text-[13px] text-muted-foreground",
  extra: "py-2 empty:hidden",
  time: "text-xs text-muted-foreground",
} as const;
// @end

export type TimelineEvent = { title: string; description?: string; time?: string; variant?: keyof typeof classes.variant };
const props = defineProps<{ items: TimelineEvent[]; class?: string }>();
</script>

<!-- Under each item's text, what it carries: <template #extra="{ item }">...</template> -->
<!-- <Timeline :items="[{ title: 'Payment failed', description: 'Card declined', time: 'Dec 3', variant: 'danger' }, { title: 'Subscription started', time: 'May 3' }]" /> -->
<template>
  <ol data-midone="timeline" :class="cn(classes.list, props.class)">
    <li v-for="(it, i) in props.items" :key="i" :class="classes.item">
      <span :class="classes.marker" aria-hidden="true">
        <span :class="cn(classes.dot, classes.variant[it.variant ?? 'primary'])" />
        <span :class="classes.line" />
      </span>
      <div :class="classes.body">
        <div :class="classes.title">{{ it.title }}</div>
        <div v-if="it.description" :class="classes.description">{{ it.description }}</div>
        <div v-if="$slots.extra" :class="classes.extra"><slot name="extra" :item="it" :index="i" /></div>
        <div v-if="it.time" :class="classes.time">{{ it.time }}</div>
      </div>
    </li>
  </ol>
</template>
