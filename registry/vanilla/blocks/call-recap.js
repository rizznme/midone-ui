// Call recap, for plain HTML, Laravel Blade and Django: the assistant writes up a call with a
// supplier. It reads the transcript first, then the summary, the decisions and the action items
// arrive one by one; a finished recap can go to the team. Read again starts it over. Copy the
// markup from call-recap.html, then start it once:
//
//   import { initCallRecap } from "./blocks/call-recap.js";
//   document.querySelectorAll('[data-midone="call-recap"]').forEach((el) => initCallRecap(el));
//
// A block: Midone UI components and tokens put together as a piece of a screen. The call is
// demo data. initCallRecap returns { destroy }.
import { buttonClass } from "../button.js";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  phone: ["M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"],
  check: ["M20 6 9 17l-5-5"],
  sparkles: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
};
const icon = (name, cls) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${cls}">${ICONS[name].map((d) => `<path d="${d}"></path>`).join("")}</svg>`;

const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const SUMMARY = "Kopi Pagi will raise the price of house beans by 6% from January. They offered to hold this month's price if we order 40 kg before Friday.";
const DECISIONS = ["Order 40 kg of house beans this week, at today's price", "Try their new Flores single origin at the Braga counter"];
const ACTIONS = [
  { task: "Place the 40 kg order", who: "RP", name: "Rina Putri", due: "Thu" },
  { task: "Update the January menu prices", who: "BS", name: "Bayu Saputra", due: "Dec 28" },
  { task: "Book a tasting for the Flores beans", who: "DA", name: "Dewi Anggraini", due: "Fri" },
];
// What is shown, by step: reading, then the summary, each decision and each action item.
const STEPS = 1 + 1 + DECISIONS.length + ACTIONS.length;
const SKELETON = [80, 64, 72, 48, 76, 56];
const TITLE = "text-xs font-medium text-muted-foreground";

export function initCallRecap(root) {
  let step = 0, sent = false, timer;
  root.innerHTML = `<div class="flex items-center gap-3 px-2 pt-1"><span class="flex size-9 shrink-0 items-center justify-center rounded-control border border-border bg-card text-foreground">${icon("phone", "size-4")}</span><div class="min-w-0 flex-1 leading-tight"><p class="truncate text-sm font-medium text-foreground">Supplier call recap</p><p class="mt-0.5 truncate text-xs text-muted-foreground">Kopi Pagi Roasters · Phone call · 18 min</p></div><span class="shrink-0 text-xs text-muted-foreground">Dec 12</span></div><div class="${PANEL} flex min-h-80 flex-col gap-4 p-4"><div data-part="body" class="contents"></div><div class="mt-auto flex items-center justify-between gap-3 border-t border-dashed border-border pt-3"><span aria-live="polite" data-part="status" class="text-xs text-muted-foreground"></span><span class="flex gap-2"><button type="button" data-midone="button" data-act="again" class="${buttonClass({ size: "sm", look: "outline", variant: "ghost" })}">Read again</button><button type="button" data-midone="button" data-act="send" class="${buttonClass({ size: "sm" })}">Send to team</button></span></div></div>`;
  const body = root.querySelector('[data-part="body"]');

  const draw = () => {
    const decisions = Math.max(0, Math.min(DECISIONS.length, step - 2));
    const actions = Math.max(0, Math.min(ACTIONS.length, step - 2 - DECISIONS.length));
    const done = step >= STEPS;
    body.innerHTML =
      step === 0
        ? `<p class="flex items-center gap-2 text-xs text-muted-foreground">${icon("sparkles", "size-3.5 text-primary")}Reading the call transcript…</p>${SKELETON.map((w) => `<span class="h-2 animate-pulse rounded-full bg-muted motion-reduce:animate-none" style="width: ${w}%"></span>`).join("")}`
        : `<section><p class="${TITLE}">Summary</p><p class="mt-1.5 text-sm leading-relaxed text-foreground">${SUMMARY}</p></section>` +
          (decisions ? `<section><p class="${TITLE}">Decisions</p><ul class="mt-1.5 flex flex-col gap-1.5">${DECISIONS.slice(0, decisions).map((d) => `<li class="flex gap-2 text-sm text-foreground">${icon("check", "mt-0.5 size-4 shrink-0 text-success")}${d}</li>`).join("")}</ul></section>` : "") +
          (actions ? `<section><p class="${TITLE}">Action items</p><ul class="mt-1.5 flex flex-col">${ACTIONS.slice(0, actions).map((a) => `<li class="flex items-center gap-2.5 py-1.5 text-sm"><span class="size-4 shrink-0 rounded-full border border-input"></span><span class="min-w-0 flex-1 truncate text-foreground">${a.task}</span><span title="${a.name}" class="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-[0.625rem] font-medium text-foreground">${a.who}</span><span class="w-12 shrink-0 text-end text-xs text-muted-foreground">${a.due}</span></li>`).join("")}</ul></section>` : "");
    root.querySelector('[data-part="status"]').textContent = done ? (sent ? "Sent to the team" : "Recap ready") : "Writing…";
    root.querySelector('[data-act="send"]').disabled = !done || sent;
  };
  // A new part arrives every 0.9 seconds after 2 seconds of reading.
  const next = () => {
    clearTimeout(timer);
    if (step < STEPS) timer = setTimeout(() => ((step += 1), draw(), next()), step === 0 ? 2000 : 900);
  };

  root.addEventListener("click", (event) => {
    const act = event.target.closest("[data-act]")?.dataset.act;
    if (act === "again") (step = 0), (sent = false), draw(), next();
    if (act === "send") (sent = true), draw();
  });
  draw();
  next();
  return { destroy: () => clearTimeout(timer) };
}
