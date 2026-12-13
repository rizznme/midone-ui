// Compare answers, for plain HTML, Laravel Blade and Django: one prompt, three models answering
// side by side as they write. Each shows how long it took and how many words it used; the first
// to finish is marked fastest. Run again asks them all once more. Copy the markup from
// compare-answers.html, then start it once:
//
//   import { initCompareAnswers } from "./blocks/compare-answers.js";
//   document.querySelectorAll('[data-midone="compare-answers"]').forEach((el) => initCompareAnswers(el));
//
// A block: Midone UI components and tokens put together as a piece of a screen. The answers are
// demo data. initCompareAnswers returns { destroy }.
import { classes as badge } from "../badge.js";
import { buttonClass } from "../button.js";

const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const PROMPT = "Write a short note to our regulars about Saturday's late opening.";
// Each model's answer, and how many characters it writes in a tenth of a second.
const MODELS = [
  { name: "Swift", meta: "1 credit", speed: 9, answer: "Heads up: this Saturday we open at 10:00 instead of 8:00 while the espresso machine gets serviced. See you then!" },
  { name: "Auto", meta: "3 credits", speed: 6, answer: "This Saturday we'll open a little later, at 10:00, while our espresso machine has its yearly service. Your usual order will be ready and waiting." },
  { name: "Deep", meta: "8 credits", speed: 4, answer: "A small change this weekend: on Saturday we open at 10:00 rather than 8:00, so our espresso machine can be serviced. Thank you for your patience, and see you for your morning coffee." },
];
const words = (s) => s.split(/\s+/).filter(Boolean).length;
const doneAt = MODELS.map((m) => Math.ceil(m.answer.length / m.speed));
const fastest = Math.min(...doneAt);

export function initCompareAnswers(root) {
  let tick = 0, timer; // tenths of a second since the run started
  root.innerHTML = `<div class="flex items-center gap-3 px-2 pt-1"><div class="min-w-0 flex-1 leading-tight"><p class="text-sm font-medium text-foreground">Compare answers</p><p class="mt-0.5 text-xs text-muted-foreground">3 models, one prompt</p></div><button type="button" data-midone="button" data-act="again" class="${buttonClass({ size: "sm", look: "outline", variant: "ghost" })}">Run again</button></div><div class="${PANEL} flex flex-col gap-3 p-3"><div class="rounded-control bg-muted/60 px-3 py-2.5"><p class="text-xs text-muted-foreground">Prompt</p><p class="mt-1 text-sm text-foreground">${PROMPT}</p></div><div data-part="answers" class="grid gap-3 sm:grid-cols-3"></div></div>`;
  const answers = root.querySelector('[data-part="answers"]');
  const again = root.querySelector('[data-act="again"]');

  const finished = () => MODELS.every((m) => tick * m.speed >= m.answer.length);
  const draw = () => {
    answers.innerHTML = MODELS.map((m, i) => {
      const done = tick >= doneAt[i];
      const tag = done && doneAt[i] === fastest ? `<span data-midone="badge" class="${badge.base} ${badge.look.outline} ${badge.variant.outline.success}">Fastest</span>` : `<span class="text-xs text-muted-foreground">${m.meta}</span>`;
      const caret = done ? "" : '<span aria-hidden="true" class="ms-0.5 inline-block h-3 w-1.5 animate-pulse rounded-[1px] bg-primary align-middle motion-reduce:animate-none"></span>';
      return `<section class="flex min-h-56 flex-col rounded-control border border-border p-3"><div class="flex items-center justify-between gap-2"><span class="text-sm font-medium text-foreground">${m.name}</span>${tag}</div><p class="mt-2 flex-1 text-xs leading-relaxed text-foreground">${m.answer.slice(0, tick * m.speed)}${caret}</p><p class="mt-3 border-t border-dashed border-border pt-2 text-xs text-muted-foreground tabular-nums">${done ? `${(doneAt[i] / 10).toFixed(1)} s · ${words(m.answer)} words` : "Writing…"}</p></section>`;
    }).join("");
    again.disabled = !finished();
  };
  // Ten ticks a second until every model has written its whole answer.
  const next = () => {
    clearTimeout(timer);
    if (!finished()) timer = setTimeout(() => ((tick += 1), draw(), next()), 100);
  };

  again.addEventListener("click", () => ((tick = 0), draw(), next()));
  draw();
  next();
  return { destroy: () => clearTimeout(timer) };
}
