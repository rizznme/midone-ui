// Written by npm run sync from registry/core/calendar.ts: change it there.
// Calendar's engine, the same in every stack: a month of events as weeks of seven days, or the same
// month as a list grouped by day.
//
// - An event that runs over several days is one bar across them, cut where a week ends. Each week
//   stacks its bars in lanes; past `maxEvents` lanes a day shows "+2 more", which opens the rest.
// - Prev, Next and Today change the month; Month and List change the view. Both are reported, so a
//   wrapper can hold them, and both can be set. With `header: false` it draws none of those: the
//   page shows its own (in a window's title bar, say) and sets `month` and `view`.
// - To the keyboard the month is one stop: arrows move a day or a week, Home and End to the week's
//   ends, Page Up and Page Down a month; Enter picks the day and opens its events. Escape closes.
// - With `editable`, events are dragged to another day (onEventChange gets the new dates; the
//   events you pass decide what is shown). With `droppable`, anything dragged from outside can be
//   dropped on a day (onDrop gets the day and the dragged text).
//
// Dates are days, written 2026-12-24; an event's `end` is its last day, and without one it is a day
// long. The wrappers own the root and give it the classes; this owns what is inside it.

export type CalendarClasses = {
  header: string; nav: string; today: string; title: string; views: string; view: string;
  month: string; weekdays: string; weekday: string; week: string; day: string; number: string; event: string; more: string;
  popup: string; popupTitle: string; popupEvent: string;
  list: string; listDay: string; listItem: string; dot: string; when: string; empty: string;
};

export type CalendarVariant = "primary" | "secondary" | "success" | "danger" | "pending" | "warning";
export type CalendarEvent = { id: string; title: string; start: string; end?: string; variant?: CalendarVariant };
export type CalendarView = "month" | "list";

export type CalendarOptions = {
  events: CalendarEvent[];
  /** What the calendar holds, for screen readers: "Events". */
  label?: string;
  /** The month shown, as 2026-12. Default: the month of `today`. */
  month?: string;
  /** The day marked as today, as 2026-12-24. Default: today. */
  today?: string;
  view?: CalendarView;
  /** false: no header of its own (Prev, Next, Today, the month's name, Month and List), for a page
   *  that shows them itself and sets `month` and `view`. Default: true. */
  header?: boolean;
  /** 0 starts the week on Sunday, 1 on Monday. */
  weekStart?: number;
  /** For the month, day and weekday names: "en-US", "id-ID". */
  locale?: string;
  /** Lanes of bars a week shows before "+2 more". */
  maxEvents?: number;
  /** Events can be dragged to another day. */
  editable?: boolean;
  /** Things dragged from outside can be dropped on a day. */
  droppable?: boolean;
  onEventClick?: (event: CalendarEvent) => void;
  onDaySelect?: (date: string) => void;
  onMonthChange?: (month: string) => void;
  onViewChange?: (view: CalendarView) => void;
  onEventChange?: (change: { id: string; start: string; end: string }) => void;
  onDrop?: (drop: { date: string; data: string }) => void;
};

export type CalendarHandle = { update: (options: Partial<CalendarOptions>) => void; destroy: () => void };

const DAY = 86_400_000;
const utc = (date: string) => Date.parse(`${date}T00:00:00Z`);
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);
const monthOf = (t: number) => iso(t).slice(0, 7);
const firstOf = (month: string) => utc(`${month}-01`);
const addMonths = (month: string, n: number) => {
  const d = new Date(firstOf(month));
  d.setUTCMonth(d.getUTCMonth() + n);
  return monthOf(d.getTime());
};
const MIME = "application/x-midone-calendar";
const ICON = (d: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
let uid = 0;
// What is being dragged inside a calendar: its event, and which of its days was grabbed.
let dragging: { owner: number; id: string; offset: number } | null = null;

const el = (tag: string, className: string, attrs: Record<string, string> = {}, text = "") => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text) node.textContent = text;
  return node;
};

export function createCalendar(root: HTMLElement, classes: CalendarClasses, initial: CalendarOptions): CalendarHandle {
  const me = ++uid;
  let o: CalendarOptions = { label: "Calendar", view: "month", weekStart: 0, locale: "en-US", maxEvents: 3, ...initial };
  const today = () => o.today ?? iso(Date.now());
  let month = o.month ?? today().slice(0, 7);
  let view: CalendarView = o.view ?? "month";
  let active = month === today().slice(0, 7) ? today() : `${month}-01`;
  let open: string | null = null; // the day whose "+more" is open
  let refocus: "grid" | "popup" | null = null;

  const fmt = (t: number, opts: Intl.DateTimeFormatOptions) => new Date(t).toLocaleDateString(o.locale, { timeZone: "UTC", ...opts });
  const span = (e: CalendarEvent) => [utc(e.start), utc(e.end && e.end >= e.start ? e.end : e.start)] as const;
  const range = (e: CalendarEvent) => {
    const [a, b] = span(e);
    return a === b ? fmt(a, { month: "short", day: "numeric" }) : `${fmt(a, { month: "short", day: "numeric" })} – ${fmt(b, { month: "short", day: "numeric" })}`;
  };
  const on = (t: number) => o.events.filter((e) => { const [a, b] = span(e); return a <= t && t <= b; }).sort((x, y) => utc(x.start) - utc(y.start));

  function go(next: string, focusDay?: string) {
    if (next !== month) {
      month = next;
      o.onMonthChange?.(month);
    }
    active = focusDay ?? (month === today().slice(0, 7) ? today() : `${month}-01`);
    open = null;
    draw();
  }

  // The visible weeks: from the week holding the 1st to the week holding the last day.
  function weeks() {
    const first = firstOf(month);
    const last = firstOf(addMonths(month, 1)) - DAY;
    const lead = (new Date(first).getUTCDay() - (o.weekStart ?? 0) + 7) % 7;
    const start = first - lead * DAY;
    const out: number[][] = [];
    for (let t = start; t <= last; t += 7 * DAY) out.push(Array.from({ length: 7 }, (_, i) => t + i * DAY));
    return out;
  }

  function header() {
    const bar = el("div", classes.header);
    const prev = el("button", classes.nav, { type: "button", "aria-label": "Previous month" });
    prev.innerHTML = ICON("m15 18-6-6 6-6");
    prev.addEventListener("click", () => go(addMonths(month, -1)));
    const next = el("button", classes.nav, { type: "button", "aria-label": "Next month" });
    next.innerHTML = ICON("m9 18 6-6-6-6");
    next.addEventListener("click", () => go(addMonths(month, 1)));
    const now = el("button", classes.today, { type: "button" }, "Today");
    now.addEventListener("click", () => go(today().slice(0, 7), today()));
    const title = el("h2", classes.title, { "aria-live": "polite" }, fmt(firstOf(month), { month: "long", year: "numeric" }));
    const views = el("div", classes.views, { role: "group", "aria-label": "View" });
    for (const [v, name] of [["month", "Month"], ["list", "List"]] as const) {
      const b = el("button", classes.view, { type: "button", "aria-pressed": String(view === v), ...(view === v ? { "data-selected": "" } : {}) }, name);
      b.addEventListener("click", () => {
        if (view === v) return;
        view = v;
        open = null;
        o.onViewChange?.(v);
        draw();
      });
      views.append(b);
    }
    bar.append(prev, next, now, title, views);
    return bar;
  }

  function eventButton(e: CalendarEvent, className: string, attrs: Record<string, string>) {
    const b = el("button", className, { type: "button", "aria-label": `${e.title}, ${range(e)}`, ...(e.variant && e.variant !== "primary" ? { "data-variant": e.variant } : {}), ...attrs }, e.title);
    b.addEventListener("click", (ev) => {
      ev.stopPropagation();
      o.onEventClick?.(e);
    });
    return b;
  }

  function monthView() {
    const grid = el("div", classes.month, { role: "grid", tabindex: "0", "aria-label": o.label ?? "Calendar", "aria-activedescendant": `midone-cal-${me}-${active}` });
    const head = el("div", classes.weekdays, { role: "row" });
    for (const t of weeks()[0]) head.append(el("div", classes.weekday, { role: "columnheader" }, fmt(t, { weekday: "short" })));
    grid.append(head);
    const max = Math.max(1, o.maxEvents ?? 3);
    for (const days of weeks()) {
      const row = el("div", classes.week, { role: "row" });
      const [ws, we] = [days[0], days[6]];
      // Lanes: longest first, each event in the first lane free over all its days in this week.
      const segs = o.events
        .map((e) => { const [a, b] = span(e); return { e, a, b, s: Math.max(a, ws), z: Math.min(b, we) }; })
        .filter((x) => x.s <= x.z)
        .sort((x, y) => x.s - y.s || y.z - y.s - (x.z - x.s) || x.e.title.localeCompare(y.e.title));
      const lanes: number[][] = [];
      const placed: { seg: (typeof segs)[number]; lane: number }[] = [];
      const hidden = new Array(7).fill(0);
      for (const seg of segs) {
        const c0 = Math.round((seg.s - ws) / DAY), c1 = Math.round((seg.z - ws) / DAY);
        let lane = lanes.findIndex((l) => l.every((c) => c < c0 || c > c1));
        if (lane === -1) { lane = lanes.length; lanes.push([]); }
        for (let c = c0; c <= c1; c++) lanes[lane].push(c);
        if (lane < max) placed.push({ seg, lane });
        else for (let c = c0; c <= c1; c++) hidden[c]++;
      }
      const shown = Math.min(lanes.length, max);
      const extra = hidden.some(Boolean) ? 1 : 0;
      // The first row is the day number's height, so bars start under it.
      row.style.gridTemplateRows = `2.125rem repeat(${shown + extra}, 1.375rem) 1fr`;
      days.forEach((t, i) => {
        const date = iso(t);
        const outside = monthOf(t) !== month;
        const count = on(t).length;
        const cell = el("div", classes.day, {
          role: "gridcell",
          id: `midone-cal-${me}-${date}`,
          "data-date": date,
          "aria-label": `${fmt(t, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}${count ? `, ${count} event${count === 1 ? "" : "s"}` : ""}`,
          ...(date === active ? { "data-active": "", "aria-selected": "true" } : {}),
          ...(outside ? { "data-outside": "" } : {}),
          ...(i === 6 ? { "data-last": "" } : {}),
        });
        cell.style.gridColumn = String(i + 1);
        cell.style.gridRow = "1 / -1";
        cell.append(el("span", classes.number, { ...(date === today() ? { "data-today": "" } : {}), ...(outside ? { "data-outside": "" } : {}) }, fmt(t, { day: "numeric" })));
        cell.addEventListener("click", () => pick(date));
        drop(cell, date);
        row.append(cell);
        if (hidden[i]) {
          const more = el("button", classes.more, { type: "button", tabindex: "-1", "aria-hidden": "true" }, `+${hidden[i]} more`);
          more.style.gridColumn = String(i + 1);
          more.style.gridRow = String(shown + 2);
          more.addEventListener("click", (ev) => { ev.stopPropagation(); active = date; open = date; refocus = "popup"; draw(); });
          row.append(more);
        }
      });
      for (const { seg, lane } of placed) {
        const c0 = Math.round((seg.s - ws) / DAY), len = Math.round((seg.z - seg.s) / DAY) + 1;
        // Pointer only: keyboard and screen reader people reach a day's events through its cell
        // (named with the count) and the day's popup, so the bars stay out of the grid's tree.
        const bar = eventButton(seg.e, classes.event, {
          tabindex: "-1",
          "aria-hidden": "true",
          ...(seg.a < seg.s ? { "data-before": "" } : {}),
          ...(seg.b > seg.z ? { "data-after": "" } : {}),
          ...(o.editable ? { draggable: "true", "data-draggable": "" } : {}),
        });
        bar.style.gridColumn = `${c0 + 1} / span ${len}`;
        bar.style.gridRow = String(lane + 2);
        if (o.editable) drag(bar, seg.e, Math.round((seg.s - seg.a) / DAY), len);
        row.append(bar);
      }
      grid.append(row);
    }
    grid.addEventListener("keydown", keys);
    return grid;
  }

  function drag(bar: HTMLElement, e: CalendarEvent, before: number, len: number) {
    bar.addEventListener("dragstart", (ev) => {
      const r = bar.getBoundingClientRect();
      // Right to left, the bar runs from its right end.
      const from = getComputedStyle(bar).direction === "rtl" ? r.right - ev.clientX : ev.clientX - r.left;
      const grabbed = Math.min(len - 1, Math.max(0, Math.floor((from / r.width) * len)));
      dragging = { owner: me, id: e.id, offset: before + grabbed };
      ev.dataTransfer?.setData(MIME, e.id);
      if (ev.dataTransfer) ev.dataTransfer.effectAllowed = "move";
      requestAnimationFrame(() => bar.setAttribute("data-dragging", ""));
    });
    bar.addEventListener("dragend", () => { dragging = null; bar.removeAttribute("data-dragging"); });
  }

  function drop(cell: HTMLElement, date: string) {
    const ours = () => dragging?.owner === me && o.editable;
    cell.addEventListener("dragover", (ev) => {
      if (!ours() && !o.droppable) return;
      ev.preventDefault();
      if (ev.dataTransfer) ev.dataTransfer.dropEffect = ours() ? "move" : "copy";
      cell.setAttribute("data-over", "");
    });
    cell.addEventListener("dragleave", () => cell.removeAttribute("data-over"));
    cell.addEventListener("drop", (ev) => {
      cell.removeAttribute("data-over");
      if (ours()) {
        ev.preventDefault();
        const e = o.events.find((x) => x.id === dragging!.id);
        if (e) {
          const [a, b] = span(e);
          const start = utc(date) - dragging!.offset * DAY;
          if (start !== a) o.onEventChange?.({ id: e.id, start: iso(start), end: iso(start + (b - a)) });
        }
        dragging = null;
      } else if (o.droppable) {
        ev.preventDefault();
        o.onDrop?.({ date, data: ev.dataTransfer?.getData("text/plain") ?? "" });
      }
    });
  }

  function pick(date: string) {
    active = date;
    open = null;
    o.onDaySelect?.(date);
    if (monthOf(utc(date)) !== month) return go(monthOf(utc(date)), date);
    refocus = "grid";
    draw();
  }

  function keys(ev: KeyboardEvent) {
    const t = utc(active);
    const lead = (new Date(t).getUTCDay() - (o.weekStart ?? 0) + 7) % 7;
    const side = getComputedStyle(root).direction === "rtl" ? -1 : 1;
    const to: Record<string, number> = { ArrowLeft: -side, ArrowRight: side, ArrowUp: -7, ArrowDown: 7, Home: -lead, End: 6 - lead };
    if (ev.key in to) {
      ev.preventDefault();
      const next = iso(t + to[ev.key] * DAY);
      refocus = "grid";
      if (next.slice(0, 7) !== month) return go(next.slice(0, 7), next);
      active = next;
      open = null;
      return draw();
    }
    if (ev.key === "PageUp" || ev.key === "PageDown") {
      ev.preventDefault();
      refocus = "grid";
      const m = addMonths(month, ev.key === "PageUp" ? -1 : 1);
      const day = Math.min(Number(active.slice(8)), new Date(firstOf(addMonths(m, 1)) - DAY).getUTCDate());
      return go(m, `${m}-${String(day).padStart(2, "0")}`);
    }
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      o.onDaySelect?.(active);
      open = on(utc(active)).length ? active : null;
      refocus = open ? "popup" : "grid";
      draw();
    }
  }

  // "+2 more", or Enter on a day: the day's events in a small card by the day.
  function popup(grid: HTMLElement) {
    if (!open) return null;
    const cell = grid.querySelector<HTMLElement>(`[data-date="${open}"]`);
    if (!cell) return null;
    const t = utc(open);
    const card = el("div", classes.popup, { role: "dialog", "aria-label": fmt(t, { month: "long", day: "numeric" }) });
    card.append(el("div", classes.popupTitle, {}, fmt(t, { weekday: "long", month: "long", day: "numeric" })));
    for (const e of on(t)) card.append(eventButton(e, classes.popupEvent, {}));
    card.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") { ev.stopPropagation(); open = null; refocus = "grid"; draw(); }
    });
    // Placed after layout, by the day, inside the root.
    requestAnimationFrame(() => {
      const r = root.getBoundingClientRect(), c = cell.getBoundingClientRect();
      card.style.top = `${c.top - r.top + 28}px`;
      card.style.left = `${Math.max(0, Math.min(c.left - r.left, r.width - card.offsetWidth))}px`;
    });
    return card;
  }

  function listView() {
    const box = el("div", classes.list, { role: "list", "aria-label": o.label ?? "Calendar" });
    const first = firstOf(month), last = firstOf(addMonths(month, 1)) - DAY;
    const shown = o.events
      .filter((e) => { const [a, b] = span(e); return a <= last && b >= first; })
      .sort((x, y) => utc(x.start) - utc(y.start) || x.title.localeCompare(y.title));
    if (!shown.length) box.append(el("div", classes.empty, { role: "listitem" }, `Nothing in ${fmt(first, { month: "long" })}.`));
    let day = "";
    for (const e of shown) {
      const start = iso(Math.max(utc(e.start), first));
      if (start !== day) {
        day = start;
        box.append(el("div", classes.listDay, { role: "presentation" }, fmt(utc(start), { weekday: "long", month: "long", day: "numeric" })));
      }
      const item = el("button", classes.listItem, { type: "button", role: "listitem", "aria-label": `${e.title}, ${range(e)}` });
      item.append(el("span", classes.dot, e.variant && e.variant !== "primary" ? { "data-variant": e.variant } : {}), document.createTextNode(e.title), el("span", classes.when, {}, range(e)));
      item.addEventListener("click", () => o.onEventClick?.(e));
      box.append(item);
    }
    return box;
  }

  function draw() {
    const wasIn = root.contains(document.activeElement);
    const body = view === "month" ? monthView() : listView();
    const card = view === "month" ? popup(body) : null;
    root.replaceChildren(...(o.header === false ? [] : [header()]), body, ...(card ? [card] : []));
    if (refocus === "popup" && card) card.querySelector<HTMLElement>("button")?.focus();
    else if ((refocus === "grid" || (wasIn && refocus !== null)) && view === "month") body.focus();
    refocus = null;
  }

  // A click outside the open card closes it.
  const outside = (ev: PointerEvent) => {
    if (!open) return;
    // Inside the calendar, what was clicked decides (another day, another "+more").
    if (root.contains(ev.target as Node)) return;
    open = null;
    draw();
  };
  document.addEventListener("pointerdown", outside, true);
  draw();

  return {
    update(next) {
      const was = o;
      o = { ...o, ...next };
      if (next.month && next.month !== was.month && next.month !== month) { month = next.month; open = null; }
      if (next.view && next.view !== was.view && next.view !== view) { view = next.view; open = null; }
      draw();
    },
    destroy() {
      document.removeEventListener("pointerdown", outside, true);
      root.replaceChildren();
    },
  };
}
