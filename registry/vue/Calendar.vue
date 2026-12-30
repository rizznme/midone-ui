<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { cn } from "./cn";
import { createCalendar, type CalendarEvent, type CalendarHandle, type CalendarView } from "./calendar-core";

// @midone-classes calendar (written by npm run sync from spec/calendar.js: change them there)
const classes = {
  root: "relative flex w-full flex-col gap-3 text-sm",
  header: "flex flex-wrap items-center gap-2",
  nav: "relative isolate inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-control font-medium cursor-pointer transition-[color,background-color,border-color,box-shadow,scale] duration-150 ease-out active:scale-[0.97] active:duration-75 outline-none focus-visible:ring-3 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:stroke-2 before:absolute before:-z-1 before:rounded-[inherit] size-8 shadow-control bg-card before:inset-0 before:border text-foreground before:border-input hover:before:bg-accent rtl:[&_svg]:-scale-x-100",
  today: "relative isolate inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-control font-medium cursor-pointer transition-[color,background-color,border-color,box-shadow,scale] duration-150 ease-out active:scale-[0.97] active:duration-75 outline-none focus-visible:ring-3 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:stroke-2 before:absolute before:-z-1 before:rounded-[inherit] h-8 px-2.5 text-xs shadow-control bg-card before:inset-0 before:border text-foreground before:border-input hover:before:bg-accent",
  title: "min-w-0 flex-1 truncate text-center text-base font-semibold",
  views: "flex items-center gap-0.5 rounded-control bg-muted/60 p-[3px]",
  view: "h-7 cursor-pointer rounded-item px-2.5 text-xs font-medium text-muted-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring hover:text-foreground data-selected:bg-card data-selected:text-foreground data-selected:shadow-control",
  month: "overflow-hidden rounded-box border border-border bg-card outline-none focus-visible:ring-3 focus-visible:ring-ring",
  weekdays: "grid grid-cols-7 border-b border-border bg-muted/40",
  weekday: "truncate px-2 py-2 text-center text-xs font-medium text-muted-foreground",
  week: "relative grid min-h-28 grid-cols-7 border-b border-border pb-1.5 last:border-b-0",
  day: "relative cursor-pointer border-e border-border p-1.5 transition-colors duration-100 data-last:border-e-0 data-outside:bg-muted/30 hover:bg-accent/40 data-over:bg-primary/8 in-focus-visible:data-active:inset-ring-2 in-focus-visible:data-active:inset-ring-ring",
  number: "flex size-6 items-center justify-center rounded-full text-xs data-outside:text-muted-foreground data-today:bg-primary data-today:font-semibold data-today:text-primary-foreground",
  event: "relative z-10 mx-1 flex h-5 min-w-0 cursor-pointer items-center truncate rounded-item px-1.5 text-start text-xs font-medium bg-primary/12 text-primary data-[variant=secondary]:bg-foreground/8 data-[variant=secondary]:text-foreground/75 data-[variant=success]:bg-success/12 data-[variant=success]:text-success data-[variant=danger]:bg-danger/12 data-[variant=danger]:text-danger data-[variant=pending]:bg-pending/12 data-[variant=pending]:text-pending data-[variant=warning]:bg-warning/15 data-[variant=warning]:text-warning outline-none focus-visible:ring-2 focus-visible:ring-ring data-before:ms-0 data-before:rounded-s-none data-after:me-0 data-after:rounded-e-none data-dragging:opacity-40 data-draggable:cursor-grab",
  more: "relative z-10 mx-1 h-5 cursor-pointer truncate rounded-item px-1.5 text-start text-xs font-medium text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
  popup: "absolute z-30 flex w-60 flex-col gap-1 p-2 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none",
  popupTitle: "px-1 pb-1 text-xs font-medium text-muted-foreground",
  popupEvent: "flex h-7 min-w-0 cursor-pointer items-center truncate rounded-item px-2 text-start text-xs font-medium bg-primary/12 text-primary data-[variant=secondary]:bg-foreground/8 data-[variant=secondary]:text-foreground/75 data-[variant=success]:bg-success/12 data-[variant=success]:text-success data-[variant=danger]:bg-danger/12 data-[variant=danger]:text-danger data-[variant=pending]:bg-pending/12 data-[variant=pending]:text-pending data-[variant=warning]:bg-warning/15 data-[variant=warning]:text-warning outline-none focus-visible:ring-2 focus-visible:ring-ring",
  list: "flex flex-col overflow-hidden rounded-box border border-border bg-card",
  listDay: "border-b border-border bg-muted/40 px-4 py-2 text-xs font-medium text-muted-foreground",
  listItem: "flex w-full cursor-pointer items-center gap-3 border-b border-border px-4 py-2.5 text-start last:border-b-0 hover:bg-accent outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset",
  dot: "size-2 shrink-0 rounded-full bg-primary data-[variant=secondary]:bg-muted-foreground data-[variant=success]:bg-success data-[variant=danger]:bg-danger data-[variant=pending]:bg-pending data-[variant=warning]:bg-warning",
  when: "ms-auto shrink-0 text-xs text-muted-foreground",
  empty: "px-4 py-10 text-center text-muted-foreground",
} as const;
// @end

/** Only what is set, so a prop left out keeps the engine's own. */
const set = <T extends object>(o: T) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;

const props = withDefaults(defineProps<{
  /** The events: id, title, start and end as 2026-12-24 (end is the last day), and a variant for the color. */
  events: CalendarEvent[];
  /** What it holds, for screen readers: "Events". */
  label?: string;
  /** The day marked as today. Default: today. */
  today?: string;
  /** false: no header of its own (Prev, Next, Today, the month's name, Month and List); show your
   *  own and set month and view. */
  header?: boolean;
  /** 0 starts the week on Sunday, 1 on Monday. */
  weekStart?: number;
  /** For the month, day and weekday names: "en-US", "id-ID". */
  locale?: string;
  /** Lanes of bars a week shows before "+2 more". */
  maxEvents?: number;
  /** Events can be dragged to another day (event-change). */
  editable?: boolean;
  /** Things dragged from outside can be dropped on a day (drop). */
  droppable?: boolean;
  class?: string;
}>(), { maxEvents: 3, header: true });
/** The month shown, as 2026-12. */
const month = defineModel<string>("month");
/** "month" or "list". */
const view = defineModel<CalendarView>("view");
const emit = defineEmits<{
  eventClick: [event: CalendarEvent];
  daySelect: [date: string];
  eventChange: [change: { id: string; start: string; end: string }];
  drop: [drop: { date: string; data: string }];
}>();
const el = ref<HTMLDivElement>();
let flow: CalendarHandle | null = null;
const options = () => set({ events: props.events, label: props.label, today: props.today, header: props.header, weekStart: props.weekStart, locale: props.locale, maxEvents: props.maxEvents, editable: props.editable, droppable: props.droppable, month: month.value, view: view.value });
onMounted(() => {
  flow = createCalendar(el.value!, classes, {
    ...options(),
    onEventClick: (e: CalendarEvent) => emit("eventClick", e),
    onDaySelect: (d: string) => emit("daySelect", d),
    onMonthChange: (m: string) => (month.value = m),
    onViewChange: (v: CalendarView) => (view.value = v),
    onEventChange: (c: { id: string; start: string; end: string }) => emit("eventChange", c),
    onDrop: (d: { date: string; data: string }) => emit("drop", d),
  } as Parameters<typeof createCalendar>[2]);
});
// By what they say, not by identity: an inline object or array is new each render.
watch(() => JSON.stringify(options()), () => flow?.update(options()));
onBeforeUnmount(() => flow?.destroy());
</script>

<!-- <Calendar v-model:month="month" :events="events" editable @event-change="move" @event-click="open" /> -->
<!-- Its content is the engine's (registry/core/calendar.ts), never Vue's. -->
<template>
  <div ref="el" data-midone="calendar" :class="cn(classes.root, props.class)" />
</template>
