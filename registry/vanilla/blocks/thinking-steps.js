// Thinking steps, for plain HTML, Laravel Blade and Django: what the assistant thinks while it
// works, then what it did. Thinking counts the seconds while its thoughts are written out; once
// done it folds into "Thought for 12s" over the steps it took, each with a check. Both parts open
// and close. Copy the markup from thinking-steps.html, then start it once:
//
//   import { initThinkingSteps } from "./blocks/thinking-steps.js";
//   document.querySelectorAll('[data-midone="thinking-steps"]').forEach((el) => initThinkingSteps(el));
//
// A block: Midone UI components and tokens put together as a piece of a screen. The thoughts are
// demo data. initThinkingSteps returns { destroy }.

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  chevron: ["m18 15-6-6-6 6"],
  done: ["M22 11.08V12a10 10 0 1 1-5.93-9.14", "m9 11 3 3L22 4"],
};
const icon = (name, cls) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${cls}">${ICONS[name].map((d) => `<path d="${d}"></path>`).join("")}</svg>`;

const THOUGHTS = [
  "The question is which drinks to cut from the winter menu. Sort the last four weeks of sales by drink, then look at the margin, so a cheap drink that sells a lot is not cut by mistake.",
  "Two drinks are new this month, so give them the weeks they have instead of four.",
];
const STEPS = [
  { title: "Searched 4 weekly sales reports", note: "28 drinks" },
  { title: "Read the cost sheet", note: "Google Sheets" },
  { title: "Compared margin with sales", note: "" },
];
const TEXT = THOUGHTS.join("\n");
const THINK = 12; // seconds it thinks for
const TOGGLE = "flex w-fit cursor-pointer items-center gap-2 rounded-item text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring";

export function initThinkingSteps(root) {
  let tenths = 0, openThoughts = true, openSteps = true, timer;
  root.innerHTML = `<button type="button" data-act="thoughts" class="${TOGGLE} text-muted-foreground hover:text-foreground"></button><div data-part="thoughts" class="ms-2 flex flex-col gap-2 border-s border-border ps-4 text-sm leading-relaxed text-muted-foreground"></div><button type="button" data-act="steps" class="${TOGGLE} font-medium text-foreground">Steps<span data-part="chevron" class="contents"></span></button><ul data-part="steps" class="ms-2 flex flex-col gap-2 border-s border-border ps-4">${STEPS.map((s) => `<li class="flex items-center gap-2 text-sm text-foreground">${icon("done", "size-4 shrink-0 text-success")}${s.title}${s.note ? `<span class="text-xs text-muted-foreground">${s.note}</span>` : ""}</li>`).join("")}</ul><button type="button" data-act="again" class="w-fit cursor-pointer rounded-item text-xs text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring">Think again</button>`;

  const part = (name) => root.querySelector(`[data-part="${name}"]`);
  const act = (name) => root.querySelector(`[data-act="${name}"]`);
  const draw = () => {
    const done = tenths >= THINK * 10;
    const thoughts = act("thoughts");
    thoughts.setAttribute("aria-expanded", String(openThoughts));
    thoughts.innerHTML = `${done ? icon("done", "size-4 text-success") : '<span class="size-4 animate-spin rounded-full border-2 border-primary/20 border-t-primary motion-reduce:animate-none"></span>'}<span${done ? "" : ' class="text-foreground"'}>${done ? `Thought for ${THINK}s` : "Thinking…"}</span>${done ? "" : `<span class="text-xs tabular-nums">${Math.floor(tenths / 10)}s</span>`}${icon("chevron", openThoughts ? "size-3.5 transition-transform" : "size-3.5 transition-transform rotate-180")}`;
    const written = TEXT.slice(0, Math.round((Math.min(tenths, 80) / 80) * TEXT.length)).split("\n");
    part("thoughts").hidden = !openThoughts;
    part("thoughts").innerHTML = written.map((t) => `<p>${t}</p>`).join("");
    act("steps").hidden = !done;
    act("steps").setAttribute("aria-expanded", String(openSteps));
    part("chevron").innerHTML = icon("chevron", openSteps ? "size-3.5 text-muted-foreground transition-transform" : "size-3.5 text-muted-foreground transition-transform rotate-180");
    part("steps").hidden = !done || !openSteps;
    act("again").hidden = !done;
  };
  // Thinking runs for THINK seconds, the thoughts written out over the first eight.
  const tick = () => {
    clearTimeout(timer);
    if (tenths < THINK * 10) timer = setTimeout(() => ((tenths += 1), tick()), 100);
    draw();
  };

  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    if (b.dataset.act === "thoughts") (openThoughts = !openThoughts), draw();
    else if (b.dataset.act === "steps") (openSteps = !openSteps), draw();
    else if (b.dataset.act === "again") (tenths = 0), tick();
  });
  tick();
  return { destroy: () => clearTimeout(timer) };
}
