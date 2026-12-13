// Assistant message, for plain HTML, Laravel Blade and Django: one reply from the café's
// assistant. How long it thought sits on top; the words fade in one by one, then copy, thumbs and
// retry appear under them. Retry writes it again. Copy the markup from assistant-message.html,
// then start it once:
//
//   import { initAssistantMessage } from "./blocks/assistant-message.js";
//   document.querySelectorAll('[data-midone="assistant-message"]').forEach((el) => initAssistantMessage(el));
//
// A block: Midone UI components and tokens put together as a piece of a screen. The reply is
// demo data. initAssistantMessage returns { destroy }.

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  sparkles: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
  copy: ["M8 8h12v12H8z", "M4 16V4h12"],
  up: ["M7 10v12", "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"],
  down: ["M17 14V2", "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"],
  retry: ["M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", "M3 3v5h5"],
  check: ["M20 6 9 17l-5-5"],
};
const icon = (name, cls) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${cls}">${ICONS[name].map((d) => `<path d="${d}"></path>`).join("")}</svg>`;

const REPLY = "Two things stood out this week. Oat milk ran out on Thursday and Friday, and the new Flores beans sold 30% faster than the house blend. I'd order 6 more litres of oat milk before the weekend.";
const WORDS = REPLY.split(" ");
const ACTION = "flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring aria-pressed:text-primary";
const WORD = "transition-[opacity,filter] duration-300 motion-reduce:transition-none";

export function initAssistantMessage(root) {
  let shown = 0, vote = null, copied = false, timer; // words in
  root.innerHTML = `<div class="flex items-center gap-2"><span class="flex size-6 items-center justify-center rounded-item bg-primary text-primary-foreground">${icon("sparkles", "size-3.5")}</span><span class="text-sm font-medium text-foreground">Café assistant</span><span class="text-xs text-muted-foreground">2:14 PM</span></div><p class="text-xs text-muted-foreground">Thought for 12s</p><p class="text-sm leading-relaxed text-foreground">${WORDS.map((w, i) => `<span data-word>${i ? ` ${w}` : w}</span>`).join("")}</p><div data-part="actions"><button type="button" data-act="copy" class="${ACTION}"></button><button type="button" aria-label="Good answer" data-vote="up" class="${ACTION}">${icon("up", "size-3.5")}</button><button type="button" aria-label="Bad answer" data-vote="down" class="${ACTION}">${icon("down", "size-3.5")}</button><button type="button" aria-label="Write it again" data-act="again" class="${ACTION}">${icon("retry", "size-3.5")}</button></div>`;

  const words = root.querySelectorAll("[data-word]");
  const draw = () => {
    words.forEach((w, i) => (w.className = `${WORD} ${i < shown ? "opacity-100 blur-none" : "opacity-0 blur-sm"}`));
    root.querySelector('[data-part="actions"]').className = `-ms-1.5 flex items-center gap-0.5 transition-opacity${shown < WORDS.length ? " invisible opacity-0" : ""}`;
    const copy = root.querySelector('[data-act="copy"]');
    copy.setAttribute("aria-label", copied ? "Copied" : "Copy");
    copy.innerHTML = icon(copied ? "check" : "copy", "size-3.5");
    root.querySelectorAll("[data-vote]").forEach((b) => b.setAttribute("aria-pressed", String(vote === b.dataset.vote)));
  };
  // A word every 70 ms, after the thinking line.
  const step = () => {
    clearTimeout(timer);
    if (shown < WORDS.length) timer = setTimeout(() => ((shown += 1), step()), shown === 0 ? 600 : 70);
    draw();
  };

  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.vote) (vote = vote === b.dataset.vote ? null : b.dataset.vote), draw();
    else if (b.dataset.act === "copy") navigator.clipboard?.writeText(REPLY).catch(() => {}), (copied = true), draw();
    else if (b.dataset.act === "again") (shown = 0), (vote = null), (copied = false), step();
  });
  step();
  return { destroy: () => clearTimeout(timer) };
}
