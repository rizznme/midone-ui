// Effort dial, for plain HTML, Laravel Blade and Django: how hard the assistant should think
// before it answers. Four stops on a ticked track (drag, click or use the arrow keys); under it
// what the stop means, how long it takes and what it costs. A dot marks the stop most people
// pick. Copy the markup from effort-dial.html, then start it once:
//
//   import { initEffortDial } from "./blocks/effort-dial.js";
//   document.querySelectorAll('[data-midone="effort-dial"]').forEach((el) => initEffortDial(el));
//
// A block: Midone UI components and tokens put together as a piece of a screen. The levels are
// demo data. initEffortDial returns { destroy }.

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const INFO = ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 16v-4", "M12 8h.01"];

const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const LEVELS = [
  { name: "Quick", text: "Answers right away", time: "~3 s", cost: "1×" },
  { name: "Balanced", text: "Checks its work once", time: "~15 s", cost: "2×" },
  { name: "Thorough", text: "Reads every source first", time: "~1 min", cost: "4×" },
  { name: "Deepest", text: "Takes as long as it needs", time: "~5 min", cost: "10×" },
];
const PICKED = 2; // the stop most people pick
const TICKS = 13; // four stops, three small ticks between each
const at = (i) => `calc(0.625rem + (100% - 1.25rem) * ${i / 3})`; // where stop i sits on the track

export function initEffortDial(root) {
  let level = 1;
  root.innerHTML = `<div class="${PANEL} flex flex-col gap-4 p-4"><p class="flex items-center gap-1.5 text-sm font-medium text-foreground">Thinking effort<span title="More effort gives better answers to hard questions, and takes longer." class="text-muted-foreground"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="size-3.5">${INFO.map((d) => `<path d="${d}"></path>`).join("")}</svg></span></p><div class="relative h-7"><div class="absolute inset-x-2.5 inset-y-0 flex items-center justify-between" aria-hidden="true">${Array.from({ length: TICKS }, () => "<span data-tick></span>").join("")}</div><span aria-hidden="true" data-part="thumb" class="absolute top-0 flex h-7 w-5 -translate-x-1/2 items-center justify-center rounded-item border border-border bg-card shadow-control transition-[left] duration-200"><span class="h-3.5 w-0.5 rounded-full bg-primary"></span></span><input type="range" min="0" max="3" step="1" aria-label="Thinking effort" class="peer absolute inset-0 size-full cursor-pointer opacity-0"><span aria-hidden="true" class="pointer-events-none absolute -inset-1 rounded-control peer-focus-visible:ring-3 peer-focus-visible:ring-ring"></span></div><div class="relative -mt-1 h-4 text-xs" aria-hidden="true">${LEVELS.map((x, i) => `<button type="button" tabindex="-1" data-level="${i}"${i % 3 ? ` style="left: ${at(i)}"` : ""}>${x.name}${i === PICKED ? '<span class="size-1 rounded-full bg-primary"></span>' : ""}</button>`).join("")}</div></div><div class="flex items-center gap-4 px-3 pt-1 pb-2"><span class="min-w-0 flex-1 leading-tight"><span data-part="name" class="block text-sm font-medium text-foreground"></span><span data-part="text" class="mt-0.5 block truncate text-xs text-muted-foreground"></span></span><span class="shrink-0 text-end leading-tight"><span data-part="time" class="block text-sm font-medium text-foreground tabular-nums"></span><span class="mt-0.5 block text-xs text-muted-foreground">Time</span></span><span class="shrink-0 text-end leading-tight"><span data-part="cost" class="block text-sm font-medium text-foreground tabular-nums"></span><span class="mt-0.5 block text-xs text-muted-foreground">Credits</span></span></div>`;

  const input = root.querySelector('input[type="range"]');
  const part = (name) => root.querySelector(`[data-part="${name}"]`);
  const draw = () => {
    const l = LEVELS[level];
    input.value = String(level);
    input.setAttribute("aria-valuetext", l.name);
    root.querySelectorAll("[data-tick]").forEach((t, i) => (t.className = `w-0.5 rounded-full transition-colors ${i % 4 === 0 ? "h-4" : "h-2"} ${i <= level * 4 ? "bg-primary" : "bg-border"}`));
    part("thumb").style.left = at(level);
    root.querySelectorAll("[data-level]").forEach((b, i) => (b.className = `absolute top-0 flex cursor-pointer items-center gap-1 whitespace-nowrap ${i === 0 ? "start-0" : i === 3 ? "end-0" : "-translate-x-1/2"} ${i === level ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground"}`));
    part("name").textContent = l.name;
    part("text").textContent = l.text;
    part("time").textContent = l.time;
    part("cost").textContent = l.cost;
  };

  input.addEventListener("input", () => ((level = Number(input.value)), draw()));
  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-level]");
    if (b) (level = Number(b.dataset.level)), draw();
  });
  draw();
  return { destroy() {} };
}
