// Source quote, for plain HTML, Laravel Blade and Django: a sentence from the assistant with a
// numbered source chip after it. The chip opens the source as a card: what it is, when it came in,
// and the line the answer was taken from, with the part it used marked. Copy the markup from
// source-quote.html, then start it once:
//
//   import { initSourceQuote } from "./blocks/source-quote.js";
//   document.querySelectorAll('[data-midone="source-quote"]').forEach((el) => initSourceQuote(el));
//
// A block: Midone UI components and tokens put together as a piece of a screen. The source is
// demo data. initSourceQuote returns { destroy }.

const QUOTE = { before: "Oat milk, 1 litre cartons: ", marked: "$2.40 each from 20 cartons, delivered Tuesdays and Fridays.", after: " Invoices are due in 14 days." };
const CHIP = "inline-flex h-5 cursor-pointer items-center gap-1 rounded-full border px-1.5 align-[0.0625rem] text-[0.6875rem] font-medium tabular-nums outline-none focus-visible:ring-3 focus-visible:ring-ring";

export function initSourceQuote(root) {
  let open = true;
  root.innerHTML = `<p class="text-sm leading-relaxed text-foreground">Susu Segar charges $2.40 a litre once you take 20 cartons, and they come twice a week. <button type="button" aria-label="Source 1, Susu Segar price list" data-act="toggle">1<span class="font-normal">sususegar.id</span></button></p><div data-part="card" class="flex flex-col gap-3 rounded-control border border-border bg-card p-3.5 shadow-control"><div class="flex items-center gap-3"><span class="flex size-8 shrink-0 items-center justify-center rounded-item bg-success text-xs font-semibold text-success-foreground">S</span><span class="min-w-0 leading-tight"><span class="block truncate text-sm font-medium text-foreground">Susu Segar price list</span><span class="mt-0.5 block text-xs text-muted-foreground">PDF · received Dec 9</span></span></div><blockquote class="border-s-2 border-primary/40 ps-3 text-sm leading-relaxed text-muted-foreground">${QUOTE.before}<mark class="rounded-[0.1875rem] bg-primary/12 px-0.5 text-foreground">${QUOTE.marked}</mark>${QUOTE.after}</blockquote></div>`;

  const chip = root.querySelector('[data-act="toggle"]');
  const draw = () => {
    chip.setAttribute("aria-expanded", String(open));
    chip.className = `${CHIP} ${open ? "border-primary/30 bg-primary/10 text-primary" : "border-border bg-muted/60 text-muted-foreground hover:text-foreground"}`;
    root.querySelector('[data-part="card"]').hidden = !open;
  };
  chip.addEventListener("click", () => ((open = !open), draw()));
  draw();
  return { destroy() {} };
}
