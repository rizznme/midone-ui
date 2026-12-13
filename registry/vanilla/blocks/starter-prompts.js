// Starter prompts, for plain HTML, Laravel Blade and Django: what to ask when the chat is empty.
// Two quick chips and two cards come in one after another; picking one sends it, and Back brings
// the suggestions again. Copy the markup from starter-prompts.html, then start it once:
//
//   import { initStarterPrompts } from "./blocks/starter-prompts.js";
//   document.querySelectorAll('[data-midone="starter-prompts"]').forEach((el) => initStarterPrompts(el));
//
// A block: Midone UI components and tokens put together as a piece of a screen. The prompts are
// demo data. initStarterPrompts returns { destroy }.
import { buttonClass } from "../button.js";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  search: ["m21 21-4.34-4.34", "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"],
  mail: ["m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"],
  chart: ["M3 3v16a2 2 0 0 0 2 2h16", "M18 17V9", "M13 17V5", "M8 17v-3"],
  calendar: ["M8 2v4", "M16 2v4", "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "M3 10h18", "M8 14h.01", "M12 14h.01", "M16 14h.01", "M8 18h.01", "M12 18h.01", "M16 18h.01"],
};
const icon = (name, cls) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${cls}">${ICONS[name].map((d) => `<path d="${d}"></path>`).join("")}</svg>`;

const CHIPS = [
  { icon: "search", text: "Show what's running low" },
  { icon: "mail", text: "Write to Kopi Pagi about the late order" },
];
const CARDS = [
  { icon: "chart", text: "Sum up this week's sales", note: "Best sellers and the slow days" },
  { icon: "calendar", text: "Plan Saturday's shifts", note: "Who is free and the busy hours" },
];
const IN = "transition-[opacity,translate] duration-300 motion-reduce:transition-none";
const CHIP = "flex h-8 min-w-0 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-3 text-sm text-foreground shadow-control outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring";
const CARD = "flex cursor-pointer flex-col items-start gap-3 rounded-box border border-border bg-card p-4 text-start shadow-box outline-none hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-ring";

export function initStarterPrompts(root) {
  let shown = 0, sent = null, timer; // suggestions in
  const all = [...CHIPS, ...CARDS];

  const draw = () => {
    const reveal = (i) => (i < shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1.5");
    if (sent === null) {
      if (!root.querySelector("[data-pick]"))
        root.innerHTML = `<p class="text-sm text-muted-foreground">Good morning, Rina. What should we start with?</p><div class="flex flex-wrap gap-2">${CHIPS.map((c, i) => `<button type="button" data-pick="${i}">${icon(c.icon, "size-3.5 shrink-0 text-muted-foreground")}<span class="truncate">${c.text}</span></button>`).join("")}</div><div class="grid gap-3 sm:grid-cols-2">${CARDS.map((c, i) => `<button type="button" data-pick="${CHIPS.length + i}"><span class="flex size-9 items-center justify-center rounded-control bg-primary/10 text-primary">${icon(c.icon, "size-4")}</span><span class="leading-tight"><span class="block text-sm font-medium text-foreground">${c.text}</span><span class="mt-1 block text-xs text-muted-foreground">${c.note}</span></span></button>`).join("")}</div>`;
      root.querySelectorAll("[data-pick]").forEach((b) => {
        const i = Number(b.dataset.pick);
        b.className = `${i < CHIPS.length ? CHIP : CARD} ${IN} ${reveal(i)}`;
      });
    } else {
      root.innerHTML = `<p class="ms-auto max-w-[85%] rounded-box rounded-tr-item bg-primary px-3.5 py-2 text-sm text-primary-foreground"></p><p class="flex items-center gap-2 text-xs text-muted-foreground"><span class="size-1.5 animate-pulse rounded-full bg-primary motion-reduce:animate-none"></span>The assistant is on it</p><button type="button" data-midone="button" data-act="back" class="${buttonClass({ size: "sm", look: "text", variant: "ghost" })} self-start">Back to suggestions</button>`;
      root.querySelector("p").textContent = sent;
    }
  };
  // One suggestion every 120 ms.
  const step = () => {
    clearTimeout(timer);
    if (sent === null && shown < all.length) timer = setTimeout(() => ((shown += 1), step()), shown === 0 ? 200 : 120);
    draw();
  };

  root.addEventListener("click", (e) => {
    const pick = e.target.closest("[data-pick]");
    if (pick) (sent = all[Number(pick.dataset.pick)].text), step();
    else if (e.target.closest('[data-act="back"]')) (sent = null), (shown = 0), root.replaceChildren(), step();
  });
  step();
  return { destroy: () => clearTimeout(timer) };
}
