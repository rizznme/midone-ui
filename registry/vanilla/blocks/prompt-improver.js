// Prompt improver, for plain HTML, Laravel Blade and Django: write a few words, and Improve turns
// them into a fuller prompt, written into the box as you watch. Undo brings your own words back.
// Copy the markup from prompt-improver.html, then start it once:
//
//   import { initPromptImprover } from "./blocks/prompt-improver.js";
//   document.querySelectorAll('[data-midone="prompt-improver"]').forEach((el) => initPromptImprover(el));
//
// A block: Midone UI components and tokens put together as a piece of a screen. The improved
// prompt is demo data. initPromptImprover returns { destroy }.
import { buttonClass } from "../button.js";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const SPARKLES = ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"];

const START = "flyer for the winter menu";
const IMPROVED =
  "Design an A5 flyer for Midone Café's winter menu. Lead with the cold brew tonic and the caramel latte, list the four new drinks with their prices, and keep the café's warm, simple look. Add the Braga address and opening hours at the bottom, and leave room for a QR code to the menu.";

export function initPromptImprover(root) {
  let before = null, written = 0, timer; // your words while improving
  root.innerHTML = `<textarea rows="5" aria-label="Prompt" placeholder="Describe what you want" class="block w-full resize-none bg-transparent px-4 pt-3.5 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground"></textarea><div class="flex items-center gap-2 px-3 pt-1 pb-3"><span data-part="status" class="min-w-0 flex-1 truncate ps-1 text-xs text-muted-foreground"></span><button type="button" data-midone="button" data-act="undo" class="${buttonClass({ size: "sm", look: "text", variant: "ghost" })}">Undo</button><button type="button" data-midone="button" data-act="improve" class="${buttonClass({ size: "sm", look: "outline", variant: "ghost" })}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="text-primary">${SPARKLES.map((d) => `<path d="${d}"></path>`).join("")}</svg>Improve</button></div>`;

  const box = root.querySelector("textarea");
  box.value = START;
  const draw = () => {
    const writing = before !== null && written < IMPROVED.length;
    box.readOnly = writing;
    root.querySelector('[data-part="status"]').textContent = writing ? "Improving…" : before !== null ? "Improved: more to go on" : "A few words is enough";
    root.querySelector('[data-act="undo"]').hidden = before === null || writing;
    root.querySelector('[data-act="improve"]').disabled = !box.value.trim() || before !== null;
  };
  // The better prompt is written in, four characters at a time.
  const write = () => {
    clearTimeout(timer);
    if (before === null || written >= IMPROVED.length) return draw();
    timer = setTimeout(() => {
      written = Math.min(IMPROVED.length, written + 4);
      box.value = IMPROVED.slice(0, written);
      write();
    }, 30);
    draw();
  };

  box.addEventListener("input", () => ((before = null), (written = 0), write()));
  root.querySelector('[data-act="improve"]').addEventListener("click", () => ((before = box.value), (written = 0), write()));
  root.querySelector('[data-act="undo"]').addEventListener("click", () => ((box.value = before ?? box.value), (before = null), (written = 0), write()));
  draw();
  return { destroy: () => clearTimeout(timer) };
}
