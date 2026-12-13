// Cited answer, for plain HTML, Laravel Blade and Django: the assistant's answer with where it
// came from. Under it a row of the sources' badges and their count; the count opens the list of
// sources, each with where it lives. Copy the markup from cited-answer.html, then start it once:
//
//   import { initCitedAnswer } from "./blocks/cited-answer.js";
//   document.querySelectorAll('[data-midone="cited-answer"]').forEach((el) => initCitedAnswer(el));
//
// A block: Midone UI components and tokens put together as a piece of a screen. The answer is
// demo data. initCitedAnswer returns { destroy }.

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  sparkles: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
  chevron: ["m6 9 6 6 6-6"],
};
const icon = (name, cls) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${cls}">${ICONS[name].map((d) => `<path d="${d}"></path>`).join("")}</svg>`;

const ANSWER = "For oat milk under $3 a litre, Susu Segar is the better pick. Kopi Pagi is a little cheaper, but Susu Segar delivers twice a week, which suits the Dago café.";
const SOURCES = [
  { letter: "S", tone: "bg-success text-success-foreground", title: "Susu Segar price list", where: "sususegar.id" },
  { letter: "K", tone: "bg-pending text-pending-foreground", title: "Kopi Pagi December prices", where: "kopipagi.id" },
  { letter: "G", tone: "bg-primary text-primary-foreground", title: "Supplier notes", where: "Google Sheets" },
  { letter: "I", tone: "bg-muted-foreground text-background", title: "Invoice #1182, Susu Segar", where: "Finance" },
  { letter: "W", tone: "bg-success text-success-foreground", title: "Chat with Ani at Susu Segar", where: "WhatsApp" },
];

export function initCitedAnswer(root) {
  let open = false;
  root.innerHTML = `<p class="flex items-center gap-2 text-xs text-muted-foreground">${icon("sparkles", "size-3.5 text-primary")}Café assistant · Suppliers</p><p class="text-sm leading-relaxed text-foreground">${ANSWER}</p><button type="button" data-act="toggle" class="flex w-fit cursor-pointer items-center gap-2.5 rounded-full py-1 ps-1 pe-2.5 text-xs text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring"><span class="flex">${SOURCES.slice(0, 3).map((s) => `<span class="-ms-1.5 flex size-5 items-center justify-center rounded-full text-[0.625rem] font-semibold ring-2 ring-card first:ms-0 ${s.tone}">${s.letter}</span>`).join("")}</span>${SOURCES.length} sources<span data-part="chevron" class="contents"></span></button><ol data-part="list" class="flex flex-col rounded-control border border-border">${SOURCES.map((s, i) => `<li class="flex items-center gap-3 border-b border-border px-3 py-2 last:border-0"><span class="w-3 shrink-0 text-xs text-muted-foreground tabular-nums">${i + 1}</span><span class="flex size-5 shrink-0 items-center justify-center rounded-full text-[0.625rem] font-semibold ${s.tone}">${s.letter}</span><span class="min-w-0 flex-1 truncate text-sm text-foreground">${s.title}</span><span class="shrink-0 text-xs text-muted-foreground">${s.where}</span></li>`).join("")}</ol>`;

  const toggle = root.querySelector('[data-act="toggle"]');
  const draw = () => {
    toggle.setAttribute("aria-expanded", String(open));
    root.querySelector('[data-part="chevron"]').innerHTML = icon("chevron", open ? "size-3.5 transition-transform rotate-180" : "size-3.5 transition-transform");
    root.querySelector('[data-part="list"]').hidden = !open;
  };
  toggle.addEventListener("click", () => ((open = !open), draw()));
  draw();
  return { destroy() {} };
}
