// Menu photos, for plain HTML, Laravel Blade and Django: the assistant draws four pictures for
// the new winter drinks. Each tile counts up as it is made, then shows its drink; pick the one
// that goes on the menu. Make again starts over. Copy the markup from menu-photos.html, then
// start it once:
//
//   import { initMenuPhotos } from "./blocks/menu-photos.js";
//   document.querySelectorAll('[data-midone="menu-photos"]').forEach((el) => initMenuPhotos(el));
//
// A block: Midone UI components and tokens put together as a piece of a screen. The pictures
// are demo data. initMenuPhotos returns { destroy }.
import { buttonClass } from "../button.js";
import { classes as illustration, initIllustration } from "../illustration.js";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  image: ["M3 3h18v18H3z", "M9 9h.01", "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"],
  check: ["M20 6 9 17l-5-5"],
};
const icon = (name, cls) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${cls}">${ICONS[name].map((d) => `<path d="${d}"></path>`).join("")}</svg>`;

const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const PROMPT = "Four winter drinks for the Braga menu: flat, bright, on a warm table.";
// Each picture, and how many percent it gains in a tenth of a second.
const PICTURES = [
  { dish: "coldbrew", label: "Cold brew tonic", speed: 3 },
  { dish: "latte", label: "Caramel latte", speed: 2 },
  { dish: "milkshake", label: "Mocha shake", speed: 4 },
  { dish: "tea", label: "Ginger tea", speed: 2.5 },
];
const CHECK = `<span data-check class="absolute end-1.5 top-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-card">${icon("check", "size-3")}</span>`;
const placeholder = () => `<div class="relative aspect-square animate-pulse rounded-control bg-muted motion-reduce:animate-none"><span class="absolute start-1.5 top-1.5 rounded-full bg-card px-1.5 py-0.5 text-[0.6875rem] font-medium text-foreground tabular-nums shadow-control">0%</span></div>`;

export function initMenuPhotos(root) {
  let tick = 0, picked = null, timer;
  root.innerHTML = `<div class="flex items-center gap-3 px-2 pt-1"><span class="flex size-9 shrink-0 items-center justify-center rounded-control border border-border bg-card text-foreground">${icon("image", "size-4")}</span><div class="min-w-0 flex-1 leading-tight"><p class="text-sm font-medium text-foreground">Menu photos</p><p class="mt-0.5 text-xs text-muted-foreground">Square · 4 pictures</p></div><span aria-live="polite" data-part="ready" class="shrink-0 text-xs text-muted-foreground tabular-nums"></span></div><div class="${PANEL} flex flex-col gap-3 p-3"><p class="text-sm text-foreground">${PROMPT}</p><div data-part="tiles" class="grid grid-cols-2 gap-2 sm:grid-cols-4"></div><div class="flex items-center justify-between gap-3 border-t border-dashed border-border pt-3"><span data-part="note" class="truncate text-xs text-muted-foreground"></span><button type="button" data-midone="button" data-act="again" class="${buttonClass({ size: "sm", look: "outline", variant: "ghost" })}">Make again</button></div></div>`;
  const tiles = root.querySelector('[data-part="tiles"]');
  const again = root.querySelector('[data-act="again"]');

  const progress = () => PICTURES.map((p) => Math.min(100, Math.floor(tick * p.speed)));
  const draw = () => {
    const now = progress();
    const ready = now.filter((p) => p === 100).length;
    if (tiles.children.length !== PICTURES.length) tiles.innerHTML = PICTURES.map(placeholder).join("");
    PICTURES.forEach((p, i) => {
      const tile = tiles.children[i];
      if (now[i] < 100) {
        if (tile.tagName === "BUTTON") tile.outerHTML = placeholder();
        tiles.children[i].firstElementChild.textContent = `${now[i]}%`;
      } else if (tile.tagName !== "BUTTON") {
        // A finished picture: its drink, drawn by the Illustration component.
        tile.outerHTML = `<button type="button" data-pick="${i}" aria-label="Use ${p.label}" class="group relative cursor-pointer rounded-control outline-none focus-visible:ring-3 focus-visible:ring-ring"><div data-midone="illustration" data-name="${p.dish}" role="img" aria-label="${p.label}" class="${illustration.root} size-auto w-full"></div></button>`;
        initIllustration(tiles.children[i].firstElementChild);
      }
      const button = tiles.children[i];
      if (button.tagName === "BUTTON") {
        button.setAttribute("aria-pressed", String(picked === i));
        const check = button.querySelector("[data-check]");
        if (picked === i && !check) button.insertAdjacentHTML("beforeend", CHECK);
        if (picked !== i && check) check.remove();
      }
    });
    root.querySelector('[data-part="ready"]').textContent = `${ready} of ${PICTURES.length} ready`;
    root.querySelector('[data-part="note"]').textContent = picked === null ? (ready === PICTURES.length ? "Pick one for the menu" : "Drawing…") : `${PICTURES[picked].label} goes on the menu`;
    again.disabled = ready < PICTURES.length;
    return ready;
  };
  const next = () => {
    clearTimeout(timer);
    if (draw() < PICTURES.length) timer = setTimeout(() => ((tick += 1), next()), 100);
  };

  root.addEventListener("click", (event) => {
    const pick = event.target.closest("[data-pick]");
    if (pick) (picked = Number(pick.dataset.pick)), draw();
    if (event.target.closest('[data-act="again"]')) (tick = 0), (picked = null), next();
  });
  next();
  return { destroy: () => clearTimeout(timer) };
}
