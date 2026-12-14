// Usage limit, for plain HTML, Laravel Blade and Django: how many messages are left in the
// current window, when it resets, and a lighter model to switch to when the heavy one runs low.
// The reset clock counts down; picking a model shows what is left on it. Copy the markup from
// usage-limit.html, then start it once:
//
//   import { initUsageLimit } from "./blocks/usage-limit.js";
//   document.querySelectorAll('[data-midone="usage-limit"]').forEach((el) => initUsageLimit(el));
//
// A block: Midone UI components and tokens put together as a piece of a screen. The plan is
// demo data. initUsageLimit returns { destroy }.
import { buttonClass } from "../button.js";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  timer: ["M10 2h4", "M12 14l3-3", "M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"],
  zap: ["M13 2 3 14h9l-1 8 10-12h-9l1-8z"],
  deep: ["M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z", "m6.08 9.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59"],
  auto: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
  swift: ["M13 2 3 14h9l-1 8 10-12h-9l1-8z"],
};
const icon = (name, cls) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${cls}">${ICONS[name].map((d) => `<path d="${d}"></path>`).join("")}</svg>`;

const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const MODELS = [
  { id: "deep", name: "Deep", text: "Long, careful answers", left: 12, of: 45 },
  { id: "auto", name: "Auto", text: "Everyday questions", left: 94, of: 150 },
  { id: "swift", name: "Swift", text: "Quick replies", left: 259, of: 400 },
];
const LOW = 0.3; // under this share left, the model is running low
const clock = (s) => `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
const OPTION = "flex w-full cursor-pointer items-center gap-3 rounded-item px-2.5 py-2 text-start outline-none focus-visible:ring-3 focus-visible:ring-ring";

export function initUsageLimit(root) {
  let model = "deep", reset = 6129;
  root.innerHTML = `<div class="flex flex-col gap-2.5 px-4 pt-2 pb-1"><div class="flex items-center justify-between gap-3 text-xs"><p data-part="status"></p><p class="flex items-center gap-1 text-muted-foreground tabular-nums">${icon("timer", "size-3.5")}<span data-part="reset" class="contents"></span></p></div><p class="flex items-baseline gap-1.5"><span data-part="left" class="text-3xl font-semibold tracking-tight text-foreground tabular-nums"></span><span data-part="of" class="text-sm text-muted-foreground"></span></p><div class="h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true"><div data-part="bar"></div></div></div><div class="${PANEL} flex flex-col p-1.5"><p class="px-2.5 pt-1.5 pb-1 text-xs text-muted-foreground">Switch to a lighter model</p><div role="radiogroup" aria-label="Model" class="flex flex-col">${MODELS.map((x) => `<button type="button" role="radio" data-model="${x.id}" class="${OPTION}"><span class="flex size-7 shrink-0 items-center justify-center rounded-item border border-border bg-muted/40 text-foreground">${icon(x.id, "size-3.5")}</span><span class="min-w-0 flex-1 leading-tight"><span class="block text-sm font-medium text-foreground">${x.name}</span><span class="mt-0.5 block text-xs text-muted-foreground">${x.text}</span></span><span class="text-xs text-muted-foreground tabular-nums">${x.left} left</span><span data-dot class="flex size-4 shrink-0 items-center justify-center rounded-full border"></span></button>`).join("")}</div><div class="mt-1 flex items-center justify-between gap-3 border-t border-dashed border-border px-2.5 pt-2.5 pb-1"><span class="text-xs text-muted-foreground">Free plan</span><button type="button" data-midone="button" class="${buttonClass({ size: "sm" })}">${icon("zap", "size-3.5")}Upgrade</button></div></div>`;

  const draw = () => {
    const m = MODELS.find((x) => x.id === model);
    const low = m.left / m.of < LOW;
    const status = root.querySelector('[data-part="status"]');
    status.className = `flex items-center gap-1.5 font-medium ${low ? "text-pending" : "text-muted-foreground"}`;
    status.innerHTML = low ? '<span class="size-1.5 rounded-full bg-pending"></span>Running low' : "Usage";
    root.querySelector('[data-part="reset"]').textContent = `Resets in ${clock(reset)}`;
    root.querySelector('[data-part="left"]').textContent = String(m.left);
    root.querySelector('[data-part="of"]').textContent = `of ${m.of} ${m.name} messages left`;
    const bar = root.querySelector('[data-part="bar"]');
    bar.className = `h-full rounded-full border transition-[width] duration-500 ${low ? "border-pending/90 bg-pending/40" : "border-primary/90 bg-primary/40"}`;
    bar.style.width = `${(m.left / m.of) * 100}%`;
    root.querySelectorAll("[data-model]").forEach((b) => {
      const on = b.dataset.model === model;
      b.setAttribute("aria-checked", String(on));
      b.className = `${OPTION} ${on ? "bg-accent" : "hover:bg-accent"}`;
      const dot = b.querySelector("[data-dot]");
      dot.className = `flex size-4 shrink-0 items-center justify-center rounded-full border ${on ? "border-primary bg-primary" : "border-input"}`;
      dot.innerHTML = on ? '<span class="size-1.5 rounded-full bg-primary-foreground"></span>' : "";
    });
  };

  root.addEventListener("click", (event) => {
    const option = event.target.closest("[data-model]");
    if (option) (model = option.dataset.model), draw();
  });
  const timer = setInterval(() => ((reset = Math.max(0, reset - 1)), draw()), 1000);
  draw();
  return { destroy: () => clearInterval(timer) };
}
