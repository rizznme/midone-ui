// Agents at work, for plain HTML, Laravel Blade and Django: the assistants' runs at the café,
// live. Timers roll while a run works, a new one slides in at the top, finished ones settle
// with a check, and a payment stops to wait on you until it is approved. Filter by all, yours,
// or waiting on you. Copy the markup from agent-runs.html, then start it once:
//
//   import { initAgentRuns } from "./blocks/agent-runs.js";
//   document.querySelectorAll('[data-midone="agent-runs"]').forEach((el) => initAgentRuns(el));
//
// A block: Midone UI components (Box, Button, Badge) and the card look of the Midone
// templates, put together as a piece of a screen. The runs below are a scripted demo that
// loops; feed it your own runs instead. initAgentRuns returns { destroy }.
import { classes as badge } from "../badge.js";
import { buttonClass } from "../button.js";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  package: ["M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z", "M12 22V12", "m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"],
  message: ["M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"],
  receipt: ["M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", "M12 17.5v-11"],
  pen: ["M12 20h9", "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"],
  check: ["M20 6 9 17l-5-5"],
};
const icon = (name, cls) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${cls}">${ICONS[name].map((d) => `<path d="${d}"></path>`).join("")}</svg>`;

const SEGMENT =
  "grid h-6 flex-auto cursor-pointer place-items-center gap-1.5 rounded-item px-2 text-xs whitespace-nowrap text-muted-foreground transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring hover:text-foreground aria-selected:bg-card aria-selected:font-medium aria-selected:text-foreground aria-selected:shadow-control aria-selected:ring-1 aria-selected:ring-input dark:aria-selected:bg-input";

const START = [
  { id: "beans", title: "Restock espresso beans", agent: "Ordering agent", where: "Kopi Pagi Roasters", icon: "package", mine: true, status: "working", seconds: 48 },
  { id: "reviews", title: "Reply to 3 new reviews", agent: "Support agent", where: "Google reviews", icon: "message", mine: false, status: "working", seconds: 131 },
  { id: "till", title: "Close yesterday's till", agent: "Finance agent", where: "Braga café", icon: "receipt", mine: false, status: "done", seconds: 44 },
];
const NEW_RUN = { id: "menu", title: "Draft Saturday's menu post", agent: "Writer agent", where: "Instagram", icon: "pen", mine: true, status: "working", seconds: 0 };
// The script, by second: what happens to which run. It starts over at LOOP.
const LOOP = 28;
const SCRIPT = {
  3: (runs) => [NEW_RUN, ...runs],
  7: (runs) => set(runs, "reviews", { status: "done" }),
  10: (runs) => set(runs, "beans", { status: "waiting", asks: "Pay Kopi Pagi $412.50" }),
  16: (runs) => (find(runs, "beans")?.status === "waiting" ? approve(runs) : runs),
  20: (runs) => set(runs, "beans", { status: "done" }),
  23: (runs) => set(runs, "menu", { status: "done" }),
};
const set = (runs, id, change) => runs.map((r) => (r.id === id ? { ...r, ...change } : r));
const find = (runs, id) => runs.find((r) => r.id === id);
const approve = (runs) => set(runs, "beans", { status: "working", asks: undefined });
const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

const FILTERS = [
  { id: "all", label: "All", keep: () => true },
  { id: "mine", label: "Mine", keep: (r) => r.mine },
  { id: "waiting", label: "To approve", keep: (r) => r.status === "waiting" },
];

/** One run's row, inside its <li>. */
const row = (r) => {
  const done = r.status === "done";
  const tile = `<span class="flex size-9 shrink-0 items-center justify-center rounded-control border border-border bg-muted/40 ${done ? "text-muted-foreground" : "text-foreground"}">${icon(r.icon, "size-4")}</span>`;
  const sub =
    r.status === "waiting"
      ? `<span class="mt-1 block truncate text-xs font-medium text-pending">${esc(r.asks)}</span>`
      : `<span class="mt-1 block truncate text-xs text-muted-foreground">${esc(r.agent)} · ${esc(r.where)}</span>`;
  const text = `<span class="min-w-0 flex-1 leading-tight"><span class="block truncate text-sm ${done ? "text-muted-foreground" : "font-medium text-foreground"}">${esc(r.title)}</span>${sub}</span>`;
  const end =
    r.status === "waiting"
      ? `<span class="flex shrink-0 items-center gap-2"><span data-midone="badge" class="${badge.base} ${badge.look.outline} ${badge.variant.outline.pending} max-sm:hidden">Needs you</span><button type="button" data-midone="button" data-approve class="${buttonClass({ size: "sm" })}">Approve</button></span>`
      : `<span class="flex shrink-0 items-center gap-2.5 text-xs text-muted-foreground tabular-nums">${clock(r.seconds)}${done ? icon("check", "size-4 text-success") : '<span role="status" aria-label="Working" class="size-4 animate-spin rounded-full border-2 border-primary/20 border-t-primary motion-reduce:animate-none"></span>'}</span>`;
  return tile + text + end;
};

export function initAgentRuns(root) {
  const list = root.querySelector('[data-midone-part="list"]');
  const summary = root.querySelector('[data-midone-part="summary"]');
  const filters = root.querySelector('[data-midone-part="filters"]');
  let runs = START;
  let filter = "all";
  let seen = new Set(START.map((r) => r.id));
  const rows = new Map(); // id -> { li, html }

  filters.innerHTML = FILTERS.map(
    (f) => `<button type="button" role="tab" data-filter="${f.id}" class="${SEGMENT}"><span class="flex items-center gap-1.5">${f.label}<span data-count class="text-muted-foreground tabular-nums"></span></span></button>`,
  ).join("");

  const draw = () => {
    const working = runs.filter((r) => r.status === "working").length;
    summary.textContent = working ? `${working} working` : "All done";
    filters.querySelectorAll("[data-filter]").forEach((b) => {
      const f = FILTERS.find((x) => x.id === b.dataset.filter);
      b.setAttribute("aria-selected", String(f.id === filter));
      b.querySelector("[data-count]").textContent = String(runs.filter(f.keep).length);
    });
    const shown = runs.filter(FILTERS.find((f) => f.id === filter).keep);
    // Rows are kept by id and redrawn only when they change, so a focused button stays put.
    for (const [id, { li }] of rows) if (!shown.some((r) => r.id === id)) (li.remove(), rows.delete(id));
    shown.forEach((r, i) => {
      let entry = rows.get(r.id);
      if (!entry) {
        const li = document.createElement("li");
        li.className = "flex items-center gap-3 rounded-item px-2.5 py-2.5";
        entry = { li, html: "" };
        rows.set(r.id, entry);
        if (!seen.has(r.id)) {
          seen.add(r.id);
          // A run that was not there before slides in from above (unless motion is reduced).
          if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
            queueMicrotask(() => li.animate([{ opacity: 0, transform: "translateY(-0.5rem)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" }));
        }
      }
      const html = row(r);
      if (entry.html !== html) (entry.li.innerHTML = html), (entry.html = html);
      if (list.children[i] !== entry.li) list.insertBefore(entry.li, list.children[i] ?? null);
    });
    let empty = list.querySelector("[data-empty]");
    if (!shown.length && !empty) list.insertAdjacentHTML("beforeend", '<li data-empty class="grid flex-1 place-items-center text-sm text-muted-foreground">Nothing here right now.</li>');
    if (shown.length && empty) empty.remove();
  };

  root.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-filter]");
    if (tab) (filter = tab.dataset.filter), draw();
    if (event.target.closest("[data-approve]")) (runs = approve(runs)), draw();
  });

  // One tick a second: working runs count up, and the script moves the runs along.
  let t = 0;
  const timer = setInterval(() => {
    t = (t + 1) % LOOP;
    if (t === 0) {
      seen = new Set(START.map((r) => r.id));
      runs = START;
    } else {
      const counted = runs.map((r) => (r.status === "working" ? { ...r, seconds: r.seconds + 1 } : r));
      runs = (SCRIPT[t] ?? ((r) => r))(counted);
    }
    draw();
  }, 1000);
  draw();
  return { destroy: () => clearInterval(timer) };
}
