// Plain reply, for plain HTML, Laravel Blade and Django: a stiff reply to a customer, rewritten
// in plain words a phrase at a time. Each stiff phrase fades out and its plain one comes in,
// marked; Show original brings back the first draft, and Rewrite again replays it. Copy the
// markup from plain-reply.html, then start it once:
//
//   import { initPlainReply } from "./blocks/plain-reply.js";
//   document.querySelectorAll('[data-midone="plain-reply"]').forEach((el) => initPlainReply(el));
//
// A block: Midone UI components and tokens put together as a piece of a screen. The reply is
// demo data. initPlainReply returns { destroy }.
import { buttonClass } from "../button.js";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const SPARKLES = ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"];

const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
// The reply, in pieces: plain text, or a stiff phrase with its plain one.
const REPLY = [
  ["We regret to inform you that", "Sorry,"],
  " your refund ",
  ["cannot be processed until", "goes out as soon as"],
  " the cups ",
  ["have been received at", "reach"],
  " our Braga café. ",
  ["Please utilize", "Please use"],
  " the courier label in this email. Refunds ",
  ["are typically disbursed within", "usually arrive in"],
  " 3 to 5 working days.",
];
const EDITS = REPLY.filter((p) => typeof p !== "string").length;
const OUTLINE = buttonClass({ size: "sm", look: "outline", variant: "ghost" });

export function initPlainReply(root) {
  let done = 0, original = false, timer;
  root.innerHTML = `<div class="flex items-center gap-3 px-2 pt-1"><div class="min-w-0 flex-1 leading-tight"><p class="truncate text-sm font-medium text-foreground">Reply to Ayu Lestari</p><p class="mt-0.5 truncate text-xs text-muted-foreground">Re: Refund for order #2041</p></div><span class="flex shrink-0 items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-3.5">${SPARKLES.map((d) => `<path d="${d}"></path>`).join("")}</svg>Plain words</span></div><div class="${PANEL} flex flex-col gap-3 p-4 text-sm leading-relaxed text-foreground"><p>Hi Ayu,</p><p data-part="reply"></p><p>Dewi, Midone Café</p><div class="mt-1 flex items-center justify-between gap-3 border-t border-dashed border-border pt-3"><span aria-live="polite" data-part="status" class="text-xs text-muted-foreground tabular-nums"></span><span class="flex gap-2"><button type="button" data-midone="button" data-act="original" class="${OUTLINE}"></button><button type="button" data-midone="button" data-act="again" class="${OUTLINE}">Rewrite again</button></span></div></div>`;

  const draw = () => {
    let edit = 0;
    root.querySelector('[data-part="reply"]').innerHTML = REPLY.map((part) => {
      if (typeof part === "string") return part;
      return !original && edit++ < done ? `<mark class="rounded-[3px] bg-primary/12 px-0.5 text-foreground">${part[1]}</mark>` : `<span class="${original ? "" : "text-muted-foreground"}">${part[0]}</span>`;
    }).join("");
    root.querySelector('[data-part="status"]').textContent = original ? "The first draft" : `${done} of ${EDITS} phrases plainer`;
    const show = root.querySelector('[data-act="original"]');
    show.textContent = original ? "Show edits" : "Show original";
    show.disabled = done < EDITS;
    root.querySelector('[data-act="again"]').disabled = done < EDITS;
  };
  // One edit every 0.8 seconds, after a second's pause.
  const next = () => {
    clearTimeout(timer);
    if (done < EDITS) timer = setTimeout(() => ((done += 1), draw(), next()), done === 0 ? 1000 : 800);
  };

  root.addEventListener("click", (event) => {
    const act = event.target.closest("[data-act]")?.dataset.act;
    if (act === "original") (original = !original), draw();
    if (act === "again") (done = 0), (original = false), draw(), next();
  });
  draw();
  next();
  return { destroy: () => clearTimeout(timer) };
}
