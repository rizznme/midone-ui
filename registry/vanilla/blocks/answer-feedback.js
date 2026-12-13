// Answer feedback, for plain HTML, Laravel Blade and Django: the actions under a reply, and what
// happens on a thumbs down. It opens a small form: a few reasons to pick, a note, and Send.
// Sending thanks you and closes it; a thumbs up just thanks you. Copy the markup from
// answer-feedback.html, then start it once:
//
//   import { initAnswerFeedback } from "./blocks/answer-feedback.js";
//   document.querySelectorAll('[data-midone="answer-feedback"]').forEach((el) => initAnswerFeedback(el));
//
// A block: Midone UI components and tokens put together as a piece of a screen. The reply is
// demo data. initAnswerFeedback returns { destroy }.
import { buttonClass } from "../button.js";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  copy: ["M8 8h12v12H8z", "M4 16V4h12"],
  retry: ["M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", "M3 3v5h5"],
  up: ["M7 10v12", "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"],
  down: ["M17 14V2", "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"],
  close: ["M18 6 6 18", "m6 6 12 12"],
  check: ["M20 6 9 17l-5-5"],
};
const icon = (name, cls) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${cls}">${ICONS[name].map((d) => `<path d="${d}"></path>`).join("")}</svg>`;

const REASONS = ["Wrong numbers", "Out of date", "Too long", "Missed the point"];
const ACTION = "flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring aria-pressed:text-primary";

export function initAnswerFeedback(root) {
  let vote = "down", open = true, reasons = ["Out of date"], thanked = false;
  root.innerHTML = `<p class="text-sm leading-relaxed text-foreground">Two supplier bills are overdue, Kopi Pagi and Susu Segar. I drafted a reminder for each.</p><div class="-ms-1.5 flex items-center gap-0.5"><button type="button" aria-label="Copy" class="${ACTION}">${icon("copy", "size-3.5")}</button><button type="button" aria-label="Write it again" class="${ACTION}">${icon("retry", "size-3.5")}</button><button type="button" aria-label="Good answer" data-act="up" class="${ACTION}">${icon("up", "size-3.5")}</button><button type="button" aria-label="Bad answer" data-act="down" class="${ACTION}">${icon("down", "size-3.5")}</button><span data-part="thanks" class="ms-2 flex items-center gap-1 text-xs text-muted-foreground">${icon("check", "size-3.5 text-success")}Thanks, noted</span></div><div data-part="form" class="flex flex-col gap-3 rounded-control border border-border bg-card p-3.5 shadow-control"><div class="flex items-center justify-between gap-3"><p class="text-sm font-medium text-foreground">What was off?</p><button type="button" aria-label="Close" data-act="close" class="-me-1 flex size-6 cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring">${icon("close", "size-3.5")}</button></div><div class="flex flex-wrap gap-1.5">${REASONS.map((r) => `<button type="button" data-reason="${r}" class="h-7 cursor-pointer rounded-full border border-border px-2.5 text-xs text-foreground outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring aria-pressed:border-primary/30 aria-pressed:bg-primary/10 aria-pressed:text-primary">${r}</button>`).join("")}</div><textarea rows="3" aria-label="Details" placeholder="Anything else? (optional)" class="block w-full resize-none rounded-control border border-input bg-transparent px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-ring"></textarea><div class="flex justify-end gap-2"><button type="button" data-midone="button" data-act="close" class="${buttonClass({ size: "sm", look: "outline", variant: "ghost" })}">Cancel</button><button type="button" data-midone="button" data-act="send" class="${buttonClass({ size: "sm" })}">Send</button></div></div>`;

  const note = root.querySelector("textarea");
  const draw = () => {
    const upBtn = root.querySelector('[data-act="up"]'), downBtn = root.querySelector('[data-act="down"]');
    upBtn.setAttribute("aria-pressed", String(vote === "up"));
    downBtn.setAttribute("aria-pressed", String(vote === "down"));
    downBtn.setAttribute("aria-expanded", String(open));
    root.querySelector('[data-part="thanks"]').hidden = !thanked;
    root.querySelector('[data-part="form"]').hidden = !open;
    root.querySelectorAll("[data-reason]").forEach((b) => b.setAttribute("aria-pressed", String(reasons.includes(b.dataset.reason))));
    root.querySelector('[data-act="send"]').disabled = !reasons.length && !note.value.trim();
  };

  note.addEventListener("input", draw);
  root.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const act = b.dataset.act;
    if (b.dataset.reason) {
      const r = b.dataset.reason;
      reasons = reasons.includes(r) ? reasons.filter((x) => x !== r) : [...reasons, r];
    } else if (act === "down") {
      if (vote === "down") (vote = null), (open = false);
      else (vote = "down"), (open = true), (thanked = false);
    } else if (act === "up") (thanked = vote !== "up"), (vote = vote === "up" ? null : "up"), (open = false);
    else if (act === "close") open = false;
    else if (act === "send") (open = false), (thanked = true), (reasons = []), (note.value = "");
    else return;
    draw();
  });
  draw();
  return { destroy() {} };
}
