// Assistant picker, for plain HTML, Laravel Blade and Django: a small chip for which of the café's
// assistants you are talking to. It opens the list of assistants, each with what it does; the one
// you pick takes the chip. Copy the markup from assistant-picker.html, then start it once:
//
//   import { initAssistantPicker } from "./blocks/assistant-picker.js";
//   document.querySelectorAll('[data-midone="assistant-picker"]').forEach((el) => initAssistantPicker(el));
//
// A block: Midone UI components and tokens put together as a piece of a screen. The assistants
// are demo data. initAssistantPicker returns { destroy }.

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  chevron: ["m6 9 6 6 6-6"],
  check: ["M20 6 9 17l-5-5"],
};
const icon = (name, cls) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${cls}">${ICONS[name].map((d) => `<path d="${d}"></path>`).join("")}</svg>`;

const ASSISTANTS = [
  { id: "ordering", name: "Ordering agent", text: "Stock, suppliers and purchase orders", letter: "O", tone: "bg-primary text-primary-foreground" },
  { id: "support", name: "Support agent", text: "Reviews, refunds and customer chats", letter: "S", tone: "bg-success text-success-foreground" },
  { id: "finance", name: "Finance agent", text: "Tills, invoices and the month's numbers", letter: "F", tone: "bg-pending text-pending-foreground" },
  { id: "writer", name: "Writer agent", text: "Menu posts, emails and signs", letter: "W", tone: "bg-danger text-danger-foreground" },
];

export function initAssistantPicker(root) {
  let picked = "ordering", open = true; // open at first, to show the list
  root.innerHTML = `<button type="button" aria-haspopup="listbox" data-act="toggle" class="flex h-8 cursor-pointer items-center gap-2 rounded-full border border-border bg-card ps-1 pe-2.5 text-xs font-medium text-foreground shadow-control outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring"></button><div role="listbox" aria-label="Assistant" data-part="list" class="absolute top-8 z-10 mt-2 w-72 max-w-full rounded-box border border-border bg-popover p-1.5 shadow-popup">${ASSISTANTS.map((x) => `<button type="button" role="option" data-pick="${x.id}" class="flex w-full cursor-pointer items-center gap-3 rounded-item px-2.5 py-2 text-start outline-none hover:bg-accent focus-visible:bg-accent"><span class="flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${x.tone}">${x.letter}</span><span class="min-w-0 flex-1 leading-tight"><span class="block text-sm font-medium text-foreground">${x.name}</span><span class="mt-0.5 block truncate text-xs text-muted-foreground">${x.text}</span></span><span data-check class="contents"></span></button>`).join("")}</div>`;

  const toggle = root.querySelector('[data-act="toggle"]');
  const draw = () => {
    const a = ASSISTANTS.find((x) => x.id === picked);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.innerHTML = `<span class="flex size-6 items-center justify-center rounded-full text-[0.625rem] font-semibold ${a.tone}">${a.letter}</span>${a.name}${icon("chevron", open ? "size-3.5 text-muted-foreground transition-transform rotate-180" : "size-3.5 text-muted-foreground transition-transform")}`;
    root.querySelector('[data-part="list"]').hidden = !open;
    root.querySelectorAll("[data-pick]").forEach((b) => {
      const on = b.dataset.pick === picked;
      b.setAttribute("aria-selected", String(on));
      b.querySelector("[data-check]").innerHTML = icon("check", on ? "size-3.5 shrink-0 text-primary" : "size-3.5 shrink-0 text-primary invisible");
    });
  };
  const set = (now) => ((open = now), draw());

  // The list closes on a click outside it or on Escape.
  const away = (e) => open && !root.contains(e.target) && set(false);
  const esc = (e) => open && e.key === "Escape" && set(false);
  document.addEventListener("pointerdown", away);
  document.addEventListener("keydown", esc);
  root.addEventListener("click", (e) => {
    const option = e.target.closest("[data-pick]");
    if (option) (picked = option.dataset.pick), set(false);
    else if (e.target.closest('[data-act="toggle"]')) set(!open);
  });
  draw();
  return { destroy: () => (document.removeEventListener("pointerdown", away), document.removeEventListener("keydown", esc)) };
}
