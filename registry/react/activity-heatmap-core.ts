// Written by npm run sync from registry/core/activity-heatmap.ts: change it there.
// Activity Heatmap's engine, the same in every stack: the last weeks as columns of seven days, each
// day a square in one of five levels (none, then quarters of the busiest day), month names over the
// columns, Mon, Wed and Fri down the side, a total over it and a legend under it.
//
// - Hovering a square, or moving with the keys, shows "12 orders on Dec 3, 2026".
// - To the keyboard it is one stop: arrows move a day or a week, Home and End to the first and last
//   day; screen readers hear the same line as the tip.
// - The first time it shows, the columns come in from the left; not with reduced motion.
//
// The wrappers own the root and give it the classes; this owns what is inside it.

export type ActivityHeatmapClasses = { summary: string; scroll: string; grid: string; month: string; weekday: string; cell: string; legend: string; tip: string };

export type ActivityDay = { date: string; count: number };

export type ActivityHeatmapOptions = {
  days: ActivityDay[];
  /** Read with the total and by screen readers: "Orders". */
  label: string;
  /** What is counted, for the tip: "orders", "commits". */
  unit?: string;
  /** How many weeks, ending at `end`. */
  weeks?: number;
  /** The last day shown, as 2026-12-24. Default: the latest day in `days`, or today. */
  end?: string;
};

export type ActivityHeatmapHandle = { update: (options: Partial<ActivityHeatmapOptions>) => void; destroy: () => void };

const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const DAY = 86_400_000;
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);
const utc = (date: string) => Date.parse(`${date}T00:00:00Z`);
const long = (t: number) => new Date(t).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
let uid = 0;

const el = (tag: string, className: string, attrs: Record<string, string> = {}) => {
  const node = document.createElement(tag);
  node.className = className;
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
};

export function createActivityHeatmap(root: HTMLElement, classes: ActivityHeatmapClasses, initial: ActivityHeatmapOptions): ActivityHeatmapHandle {
  let o = { unit: "", weeks: 26, ...initial };
  const id = `midone-heatmap-${++uid}`;
  root.tabIndex = 0;
  root.setAttribute("role", "group");
  let cells: { el: HTMLElement; t: number; count: number }[] = [];
  let active = -1;
  const tip = el("div", classes.tip, { "aria-hidden": "true" });
  const live = el("span", "sr-only", { "aria-live": "polite" });

  const line = (c: { t: number; count: number }) => [c.count.toLocaleString("en-US"), o.unit, "on", long(c.t)].filter(Boolean).join(" ");

  function draw() {
    const counts = new Map(o.days.map((d) => [d.date, d.count]));
    const last = o.end ? utc(o.end) : o.days.length ? Math.max(...o.days.map((d) => utc(d.date))) : utc(iso(Date.now()));
    // Columns run Sunday to Saturday; the last column ends on the last day's Saturday.
    const lastSaturday = last + (6 - new Date(last).getUTCDay()) * DAY;
    const first = lastSaturday - (o.weeks * 7 - 1) * DAY;
    const top = Math.max(1, ...o.days.map((d) => d.count));
    const level = (n: number) => (n <= 0 ? 0 : Math.min(4, Math.ceil((n / top) * 4)));

    const grid = el("div", classes.grid);
    // The side: Mon, Wed, Fri, in the first column.
    grid.append(el("span", classes.month));
    ["", "Mon", "", "Wed", "", "Fri", ""].forEach((d) => {
      const w = el("span", classes.weekday);
      w.textContent = d;
      grid.append(w);
    });
    cells = [];
    let total = 0;
    for (let w = 0; w < o.weeks; w++) {
      const start = first + w * 7 * DAY;
      const month = el("span", classes.month);
      // A month's name over the first column that starts in it.
      const d = new Date(start);
      if (w === 0 || d.getUTCDate() <= 7) month.textContent = d.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
      grid.append(month);
      for (let day = 0; day < 7; day++) {
        const t = start + day * DAY;
        const cell = el("span", classes.cell, { "data-level": "0" });
        if (t > last) cell.style.visibility = "hidden";
        else {
          const count = counts.get(iso(t)) ?? 0;
          total += count;
          cell.dataset.level = String(level(count));
          cell.dataset.index = String(cells.length);
          cells.push({ el: cell, t, count });
        }
        cell.dataset.week = String(w);
        grid.append(cell);
      }
    }
    const summary = el("p", classes.summary, { id: `${id}-summary` });
    summary.textContent = [total.toLocaleString("en-US"), o.unit, `in the last ${o.weeks} weeks`].filter(Boolean).join(" ");
    const scroll = el("div", classes.scroll);
    scroll.append(grid);
    const legend = el("div", classes.legend, { "aria-hidden": "true" });
    legend.append(Object.assign(el("span", ""), { textContent: "Less" }));
    for (let l = 0; l <= 4; l++) legend.append(el("span", classes.cell, { "data-level": String(l) }));
    legend.append(Object.assign(el("span", ""), { textContent: "More" }));
    root.setAttribute("aria-label", `${o.label}, ${summary.textContent}. Arrow keys move between days.`);
    root.replaceChildren(summary, scroll, legend, tip, live);
    active = Math.min(active, cells.length - 1);
    return scroll;
  }

  function show(i: number, announce: boolean) {
    cells[active]?.el.removeAttribute("data-active");
    active = i;
    const c = cells[i];
    if (!c) return hide();
    if (announce) c.el.toggleAttribute("data-active", true);
    const box = root.getBoundingClientRect();
    const at = c.el.getBoundingClientRect();
    tip.textContent = line(c);
    tip.style.left = `${at.left - box.left + at.width / 2}px`;
    tip.style.top = `${at.top - box.top - 6}px`;
    tip.toggleAttribute("data-shown", true);
    if (announce) {
      live.textContent = line(c);
      c.el.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }
  function hide() {
    tip.removeAttribute("data-shown");
    cells[active]?.el.removeAttribute("data-active");
  }

  const onOver = (e: PointerEvent) => {
    const i = Number((e.target as HTMLElement).dataset?.index ?? -1);
    if (i >= 0) show(i, false);
  };
  const onLeave = () => document.activeElement !== root && hide();
  const onKey = (e: KeyboardEvent) => {
    // Right to left, the weeks run leftward, so the arrows swap.
    const side = getComputedStyle(root).direction === "rtl" ? -1 : 1;
    const moves: Record<string, number> = { ArrowDown: 1, ArrowUp: -1, ArrowRight: 7 * side, ArrowLeft: -7 * side };
    let next = active < 0 ? cells.length - 1 : active;
    if (e.key in moves) next = Math.min(cells.length - 1, Math.max(0, next + moves[e.key]));
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = cells.length - 1;
    else return;
    e.preventDefault();
    show(next, true);
  };
  const onFocus = () => show(active < 0 ? cells.length - 1 : active, true);
  const onBlur = () => hide();

  let scroll = draw();
  // Scrolled to the newest days, where people look first.
  const toEnd = () => (scroll.scrollLeft = scroll.scrollWidth);
  requestAnimationFrame(toEnd);

  const seen = typeof IntersectionObserver !== "undefined"
    ? new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        seen?.disconnect();
        if (reduced()) return;
        for (const cell of root.querySelectorAll<HTMLElement>("[data-week]")) {
          cell.animate([{ opacity: 0, transform: "scale(0.4)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: Number(cell.dataset.week) * 16, easing: EASE, fill: "backwards" });
        }
      }, { threshold: 0.3 })
    : null;
  seen?.observe(root);

  root.addEventListener("pointerover", onOver);
  root.addEventListener("pointerleave", onLeave);
  root.addEventListener("keydown", onKey);
  root.addEventListener("focus", onFocus);
  root.addEventListener("blur", onBlur);

  return {
    update(next) {
      o = { ...o, ...next };
      scroll = draw();
      requestAnimationFrame(toEnd);
    },
    destroy() {
      seen?.disconnect();
      root.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("keydown", onKey);
      root.removeEventListener("focus", onFocus);
      root.removeEventListener("blur", onBlur);
      root.replaceChildren();
    },
  };
}
