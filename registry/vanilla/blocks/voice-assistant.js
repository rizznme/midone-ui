// Voice assistant, for plain HTML, Laravel Blade and Django: a call with the café's assistant.
// The orb breathes in the theme's primary colour while it listens, thinks and speaks; the call
// timer runs; Mute and Captions switch on and off, and End closes the call (Call again starts a
// new one). Copy the markup from voice-assistant.html, then start it once:
//
//   import { initVoiceAssistant } from "./blocks/voice-assistant.js";
//   document.querySelectorAll('[data-midone="voice-assistant"]').forEach((el) => initVoiceAssistant(el));
//
// A block: Midone UI components and tokens put together as a piece of a screen. The talk is
// demo data. initVoiceAssistant returns { destroy }.
import { buttonClass } from "../button.js";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  sparkles: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
  mic: ["M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", "M19 10v2a7 7 0 0 1-14 0v-2", "M12 19v3"],
  micOff: ["m2 2 20 20", "M18.89 13.23A7.12 7.12 0 0 0 19 12v-2", "M5 10v2a7 7 0 0 0 12 5", "M15 9.34V5a3 3 0 0 0-5.68-1.33", "M9 9v3a3 3 0 0 0 5.12 2.12", "M12 19v3"],
  captions: ["M7 15h4M15 15h2M7 11h2M13 11h4", "M3 5h18v14H3z"],
  phoneOff: ["M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2C10.611 22 2 13.389 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473", "M22 2 2 22"],
};
const icon = (name, cls) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${cls}">${ICONS[name].map((d) => `<path d="${d}"></path>`).join("")}</svg>`;

// The orb: the primary colour, lit from the top left, glowing into the card.
const ORB = "background: radial-gradient(circle at 35% 30%, color-mix(in oklab, var(--color-primary) 35%, var(--color-card)), var(--color-primary) 55%, color-mix(in oklab, var(--color-primary) 65%, var(--color-foreground))); box-shadow: 0 0 48px color-mix(in oklab, var(--color-primary) 40%, transparent);";
// What the assistant is doing, in turn, and what the captions say meanwhile.
const STEPS = [
  { state: "Listening", caption: "“How many croissants did we sell today?”" },
  { state: "Thinking", caption: "Checking today's sales…" },
  { state: "Speaking", caption: "“Ninety-two, eight more than last Friday.”" },
];
const TOGGLE = "flex size-11 cursor-pointer items-center justify-center rounded-full border transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring";
const ON = "border-primary/30 bg-primary/10 text-primary";
const OFF = "border-border bg-card text-foreground hover:bg-accent";
const LABEL = "flex flex-col items-center gap-1.5 text-[0.6875rem] text-muted-foreground";
const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function initVoiceAssistant(root) {
  let seconds = 84, step = 0, muted = false, captions = true, ended = false;
  let timers = [], run;
  root.innerHTML = `<div class="flex w-full items-center gap-2 text-xs">${icon("sparkles", "size-3.5 text-primary")}<span class="font-medium text-foreground">Café assistant</span><span class="ms-auto flex items-center gap-1.5 rounded-full border border-border bg-card px-2 py-0.5 text-muted-foreground tabular-nums"><span data-part="dot" class="size-1.5 rounded-full bg-success"></span><span data-part="clock"></span></span></div><div class="flex h-44 items-center justify-center"><div data-part="orb" class="size-32 rounded-full transition-opacity" style="${ORB}"></div></div><p aria-live="polite" data-part="state" class="text-sm font-medium text-foreground"></p><p data-part="caption" class="min-h-10 px-2 text-center text-xs text-muted-foreground"></p><div data-part="controls"></div>`;
  const part = (name) => root.querySelector(`[data-part="${name}"]`);

  const drawControls = () => {
    const slot = part("controls");
    if (ended) {
      slot.outerHTML = `<button type="button" data-midone="button" data-part="controls" class="${buttonClass({ size: "sm" })} mt-2 mb-1">Call again</button>`;
      return;
    }
    slot.outerHTML = `<div data-part="controls" class="mt-2 flex items-start gap-5"><span class="${LABEL}"><button type="button" data-act="mute" aria-pressed="${muted}" aria-label="${muted ? "Unmute" : "Mute"}" class="${TOGGLE} ${muted ? ON : OFF}">${icon(muted ? "micOff" : "mic", "size-4")}</button>${muted ? "Unmute" : "Mute"}</span><span class="${LABEL}"><button type="button" data-act="captions" aria-pressed="${captions}" aria-label="Captions" class="${TOGGLE} ${captions ? ON : OFF}">${icon("captions", "size-4")}</button>Captions</span><span class="${LABEL}"><button type="button" data-act="end" aria-label="End call" class="${TOGGLE} border-danger bg-danger text-danger-foreground hover:opacity-90">${icon("phoneOff", "size-4")}</button>End</span></div>`;
  };
  const draw = () => {
    part("clock").textContent = clock(seconds);
    part("dot").className = `size-1.5 rounded-full ${ended ? "bg-muted-foreground" : "bg-success"}`;
    part("orb").className = `size-32 rounded-full transition-opacity${ended ? " opacity-30 grayscale" : ""}`;
    part("state").textContent = ended ? `Call ended · ${clock(seconds)}` : muted ? "Muted" : STEPS[step].state;
    const caption = part("caption");
    caption.textContent = STEPS[step].caption;
    caption.classList.toggle("invisible", !(captions && !ended));
  };
  // The orb breathes: slowly while listening, quicker while speaking, still once the call ends.
  const breathe = () => {
    run?.cancel();
    if (ended || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fast = STEPS[step].state === "Speaking";
    run = part("orb").animate([{ transform: "scale(0.94)" }, { transform: "scale(1.04)" }], { duration: fast ? 420 : 1400, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
  };
  // The call's clock, and the assistant's turn, every 3 seconds.
  const start = () => {
    timers = [
      setInterval(() => ((seconds += 1), draw()), 1000),
      setInterval(() => ((step = (step + 1) % STEPS.length), draw(), breathe()), 3000),
    ];
  };
  const stop = () => timers.forEach(clearInterval);

  root.addEventListener("click", (event) => {
    const act = event.target.closest("[data-act]")?.dataset.act;
    if (act === "mute") muted = !muted;
    else if (act === "captions") captions = !captions;
    else if (act === "end") (ended = true), stop();
    else if (event.target.closest('[data-part="controls"][data-midone="button"]')) (seconds = 0), (step = 0), (ended = false), start();
    else return;
    drawControls();
    draw();
    breathe();
  });
  drawControls();
  draw();
  breathe();
  start();
  return { destroy: () => (stop(), run?.cancel()) };
}
