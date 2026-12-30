// Calendar: a month of events, or the same month as a list. Events that run over several days are one
// bar across them; past `maxEvents` a day says "+2 more" and opens the rest. Events can be dragged to
// other days, and things from outside dropped on a day (registry/core/calendar.ts draws it).
import { classes as button } from "./button.js";
import { focus, popupLook } from "./_parts.js";

export const name = "calendar";

const outline = `${button.look.outline} ${button.variant.outline.ghost}`;
// One color per variant, for the bars, the dots and the list.
const tone =
  "bg-primary/12 text-primary data-[variant=secondary]:bg-foreground/8 data-[variant=secondary]:text-foreground/75 data-[variant=success]:bg-success/12 data-[variant=success]:text-success data-[variant=danger]:bg-danger/12 data-[variant=danger]:text-danger data-[variant=pending]:bg-pending/12 data-[variant=pending]:text-pending data-[variant=warning]:bg-warning/15 data-[variant=warning]:text-warning";
const dot =
  "bg-primary data-[variant=secondary]:bg-muted-foreground data-[variant=success]:bg-success data-[variant=danger]:bg-danger data-[variant=pending]:bg-pending data-[variant=warning]:bg-warning";

export const classes = {
  root: "relative flex w-full flex-col gap-3 text-sm",
  header: "flex flex-wrap items-center gap-2",
  nav: `${button.base} size-8 ${outline} rtl:[&_svg]:-scale-x-100`,
  today: `${button.base} ${button.size.sm} ${outline}`,
  title: "min-w-0 flex-1 truncate text-center text-base font-semibold",
  views: "flex items-center gap-0.5 rounded-control bg-muted/60 p-[3px]",
  view: `h-7 cursor-pointer rounded-item px-2.5 text-xs font-medium text-muted-foreground ${focus} hover:text-foreground data-selected:bg-card data-selected:text-foreground data-selected:shadow-control`,
  // The month: one stop for the keyboard, the arrows move the day.
  month: `overflow-hidden rounded-box border border-border bg-card ${focus}`,
  weekdays: "grid grid-cols-7 border-b border-border bg-muted/40",
  weekday: "truncate px-2 py-2 text-center text-xs font-medium text-muted-foreground",
  // Rows: the day numbers, a row per event lane, then the rest (set on each week).
  week: "relative grid min-h-28 grid-cols-7 border-b border-border pb-1.5 last:border-b-0",
  day: "relative cursor-pointer border-e border-border p-1.5 transition-colors duration-100 data-last:border-e-0 data-outside:bg-muted/30 hover:bg-accent/40 data-over:bg-primary/8 in-focus-visible:data-active:inset-ring-2 in-focus-visible:data-active:inset-ring-ring",
  number: "flex size-6 items-center justify-center rounded-full text-xs data-outside:text-muted-foreground data-today:bg-primary data-today:font-semibold data-today:text-primary-foreground",
  // A bar loses its rounded end where it runs on into the next week, or came from the last.
  event: `relative z-10 mx-1 flex h-5 min-w-0 cursor-pointer items-center truncate rounded-item px-1.5 text-start text-xs font-medium ${tone} outline-none focus-visible:ring-2 focus-visible:ring-ring data-before:ms-0 data-before:rounded-s-none data-after:me-0 data-after:rounded-e-none data-dragging:opacity-40 data-draggable:cursor-grab`,
  more: "relative z-10 mx-1 h-5 cursor-pointer truncate rounded-item px-1.5 text-start text-xs font-medium text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
  // "+2 more" opens the day's events here.
  popup: `absolute z-30 flex w-60 flex-col gap-1 p-2 ${popupLook}`,
  popupTitle: "px-1 pb-1 text-xs font-medium text-muted-foreground",
  popupEvent: `flex h-7 min-w-0 cursor-pointer items-center truncate rounded-item px-2 text-start text-xs font-medium ${tone} outline-none focus-visible:ring-2 focus-visible:ring-ring`,
  list: "flex flex-col overflow-hidden rounded-box border border-border bg-card",
  listDay: "border-b border-border bg-muted/40 px-4 py-2 text-xs font-medium text-muted-foreground",
  listItem: `flex w-full cursor-pointer items-center gap-3 border-b border-border px-4 py-2.5 text-start last:border-b-0 hover:bg-accent ${focus} focus-visible:ring-inset`,
  dot: `size-2 shrink-0 rounded-full ${dot}`,
  when: "ms-auto shrink-0 text-xs text-muted-foreground",
  empty: "px-4 py-10 text-center text-muted-foreground",
};

export const snippets = (c) => `<!-- calendar: data-events (JSON, [{"id":"1","title":"Workshop","start":"2026-12-11","end":"2026-12-13","variant":"success"}],
     end is the last day), data-month (2026-12), data-today, data-view (month or list), data-week-start (0 Sunday,
     1 Monday), data-locale, data-max-events, data-editable, data-droppable, then initCalendar(el, { onEventClick, ... }). -->
<div data-midone="calendar" data-label="Events" data-month="2026-12" data-events='[{"id":"1","title":"Workshop","start":"2026-12-11","end":"2026-12-13"}]' class="${c.root}"></div>`;
