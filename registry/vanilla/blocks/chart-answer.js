// Chart answer, for plain HTML, Laravel Blade and Django: a question about the café's numbers,
// answered with a chart. The assistant runs its query, then writes the answer and draws the weeks
// as bars; follow-up questions sit under it. Ask again replays it. Copy the markup from
// chart-answer.html, then start it once:
//
//   import { initChartAnswer } from "./blocks/chart-answer.js";
//   document.querySelectorAll('[data-midone="chart-answer"]').forEach((el) => initChartAnswer(el));
//
// A block: Midone UI components and tokens put together as a piece of a screen. The numbers are
// demo data. initChartAnswer returns { destroy }.
import { buttonClass } from "../button.js";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  sparkles: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
  check: ["M20 6 9 17l-5-5"],
};
const icon = (name, cls) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${cls}">${ICONS[name].map((d) => `<path d="${d}"></path>`).join("")}</svg>`;

const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const QUESTION = "How did GoFood orders move in November?";
const ANSWER = "GoFood orders rose 18% to 1,284. Week 4 was the busiest, with the new winter drinks.";
const WEEKS = [
  { label: "Week 1", orders: 268 },
  { label: "Week 2", orders: 301 },
  { label: "Week 3", orders: 322 },
  { label: "Week 4", orders: 393 },
];
const MAX = Math.max(...WEEKS.map((w) => w.orders));
const FOLLOW = ["Compare with GrabFood", "Show it by day"];
const SUMMARY = `GoFood orders by week: ${WEEKS.map((w) => `${w.label} ${w.orders}`).join(", ")}`;

export function initChartAnswer(root) {
  let step = 0, timer; // 0 querying, 1 answered, 2 drawn
  root.innerHTML = `<div class="${PANEL} flex flex-col gap-4 p-4"><div class="flex items-start justify-end gap-2"><p class="rounded-box rounded-tr-item bg-muted px-3 py-2 text-sm text-foreground">${QUESTION}</p><span class="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-[0.625rem] font-medium text-primary-foreground">RP</span></div><p data-part="status" class="flex items-center gap-2 text-xs text-muted-foreground"></p><div data-part="answer" class="contents"></div><div class="flex h-40 items-end gap-3 border-b border-border pb-px" role="img" aria-label="${SUMMARY}">${WEEKS.map((w) => `<div class="flex h-full flex-1 flex-col items-center justify-end gap-1.5"><span data-value class="text-xs text-muted-foreground tabular-nums transition-opacity">${w.orders}</span><span data-bar class="w-full rounded-t-item border border-b-0 border-primary/90 bg-primary/40 transition-[height] duration-500" style="height: 0%"></span></div>`).join("")}</div><div class="-mt-2 flex gap-3">${WEEKS.map((w) => `<span class="flex-1 text-center text-xs text-muted-foreground">${w.label}</span>`).join("")}</div><div class="flex flex-wrap items-center gap-2">${FOLLOW.map((f) => `<span data-follow class="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs text-foreground">${icon("sparkles", "size-3 text-primary")}${f}</span>`).join("")}<span class="flex-1"></span><button type="button" data-midone="button" data-act="again" class="${buttonClass({ size: "sm", look: "text", variant: "ghost" })}">Ask again</button></div></div>`;

  const draw = () => {
    root.querySelector('[data-part="status"]').innerHTML = (step === 0 ? '<span class="size-3.5 animate-spin rounded-full border-2 border-primary/20 border-t-primary motion-reduce:animate-none"></span>' : icon("check", "size-3.5 text-success")) + (step === 0 ? "Reading November's orders…" : "Read 1,284 orders from November");
    root.querySelector('[data-part="answer"]').innerHTML = step === 0 ? `<div class="flex flex-col gap-2">${[72, 48].map((w) => `<span class="h-2 animate-pulse rounded-full bg-muted motion-reduce:animate-none" style="width: ${w}%"></span>`).join("")}</div>` : `<p class="text-sm leading-relaxed text-foreground">${ANSWER}</p>`;
    root.querySelectorAll("[data-value]").forEach((el) => el.classList.toggle("opacity-0", step < 2));
    root.querySelectorAll("[data-bar]").forEach((el, i) => (el.style.height = step < 2 ? "0%" : `${(WEEKS[i].orders / MAX) * 78}%`));
    root.querySelectorAll("[data-follow]").forEach((el) => el.classList.toggle("invisible", step < 2));
    root.querySelector('[data-act="again"]').disabled = step < 2;
  };
  const next = () => {
    clearTimeout(timer);
    if (step < 2) timer = setTimeout(() => ((step += 1), draw(), next()), step === 0 ? 1600 : 500);
  };

  root.querySelector('[data-act="again"]').addEventListener("click", () => ((step = 0), draw(), next()));
  draw();
  next();
  return { destroy: () => clearTimeout(timer) };
}
