// Written by npm run sync from registry/core/hold-to-confirm.ts: change it there.
// Hold to Confirm's engine, the same in every stack: a button that fills while it is held (pointer,
// Space or Enter) and confirms when it is full. Let go early and the fill drains back, faster than it
// came. Once confirmed it says so (the done label, a check) and, after a while, is ready again.
//
// - Screen readers hear the label and "Press and hold to confirm", then the done label when it is.
// - With the system set to reduce motion the fill still shows how long is left, but nothing shakes.
//
// The wrappers own the root (a <button>) and give it the classes; this owns what is inside it.

export type HoldToConfirmClasses = { fill: string; label: string; icon: string };

export type HoldToConfirmOptions = {
  label: string;
  /** What it says once confirmed. */
  doneLabel?: string;
  /** How long to hold, in milliseconds. */
  duration?: number;
  /** How long it stays confirmed before it can be used again, in milliseconds. 0 keeps it done. */
  resetAfter?: number;
  disabled?: boolean;
  onConfirm?: () => void;
};

export type HoldToConfirmHandle = { update: (options: Partial<HoldToConfirmOptions>) => void; reset: () => void; destroy: () => void };

const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const TRASH = '<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>';
const CHECK = '<path d="M20 6 9 17l-5-5"/>';
let uid = 0;

export function createHoldToConfirm(root: HTMLElement, classes: HoldToConfirmClasses, initial: HoldToConfirmOptions): HoldToConfirmHandle {
  let o = { doneLabel: "Done", duration: 1200, resetAfter: 2500, disabled: false, ...initial };
  const id = `midone-hold-${++uid}`;
  const fill = document.createElement("span");
  fill.className = classes.fill;
  fill.setAttribute("aria-hidden", "true");
  fill.style.transform = "scaleX(0)";
  const label = document.createElement("span");
  label.className = classes.label;
  const hint = document.createElement("span");
  hint.className = "sr-only";
  hint.id = `${id}-hint`;
  hint.textContent = "Press and hold to confirm";
  const live = document.createElement("span");
  live.className = "sr-only";
  live.setAttribute("aria-live", "polite");
  root.replaceChildren(fill, label, hint, live);
  root.setAttribute("aria-describedby", hint.id);

  let done = false;
  let run: Animation | null = null;
  let timer = 0;
  const icon = (path: string) => `<svg viewBox="0 0 24 24" class="${classes.icon}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  const text = (s: string) => s.replace(/[&<>"]/g, (ch) => `&#${ch.charCodeAt(0)};`);

  function draw() {
    label.innerHTML = `${icon(done ? CHECK : TRASH)}<span>${text(done ? o.doneLabel : o.label)}</span>`;
    root.toggleAttribute("data-done", done);
    fill.toggleAttribute("data-done", done);
    root.toggleAttribute("data-disabled", o.disabled);
    root.setAttribute("aria-disabled", String(o.disabled || done));
  }

  /** How full it is now, 0 to 1: the running animation's, or where it stopped. */
  const now = () => {
    const t = getComputedStyle(fill).transform;
    if (t && t !== "none") return new DOMMatrixReadOnly(t).a;
    const m = /scaleX\(([\d.]+)\)/.exec(fill.style.transform);
    return m ? Number(m[1]) : 0;
  };

  let holding = false;
  function hold() {
    if (done || o.disabled || holding) return;
    holding = true;
    const from = now();
    run?.cancel();
    fill.style.transform = `scaleX(${from})`;
    run = fill.animate([{ transform: `scaleX(${from})` }, { transform: "scaleX(1)" }], { duration: o.duration * (1 - from), easing: "linear", fill: "forwards" });
    run.onfinish = confirm;
  }
  function letGo() {
    if (done || !holding) return;
    holding = false;
    const from = now();
    run?.cancel();
    fill.style.transform = `scaleX(${from})`;
    // Back faster than it came, eased, so letting go feels like a release.
    run = fill.animate([{ transform: `scaleX(${from})` }, { transform: "scaleX(0)" }], { duration: Math.max(120, 380 * from), easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" });
    run.onfinish = () => (fill.style.transform = "scaleX(0)");
  }
  function confirm() {
    holding = false;
    done = true;
    fill.style.transform = "scaleX(1)";
    draw();
    live.textContent = o.doneLabel;
    if (!reduced()) root.animate([{ scale: "1" }, { scale: "1.04" }, { scale: "1" }], { duration: 260, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" });
    o.onConfirm?.();
    if (o.resetAfter > 0) timer = window.setTimeout(reset, o.resetAfter);
  }
  function reset() {
    clearTimeout(timer);
    done = false;
    holding = false;
    run?.cancel();
    run = null;
    fill.style.transform = "scaleX(0)";
    live.textContent = "";
    draw();
  }

  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    root.setPointerCapture(e.pointerId);
    hold();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== " " && e.key !== "Enter") return;
    e.preventDefault();
    if (!e.repeat) hold();
  };
  const onKeyUp = (e: KeyboardEvent) => (e.key === " " || e.key === "Enter") && letGo();
  // A click (or Enter's) does nothing on its own: only holding confirms.
  const onClick = (e: MouseEvent) => e.preventDefault();

  root.addEventListener("pointerdown", onDown);
  root.addEventListener("pointerup", letGo);
  root.addEventListener("pointercancel", letGo);
  root.addEventListener("lostpointercapture", letGo);
  root.addEventListener("keydown", onKeyDown);
  root.addEventListener("keyup", onKeyUp);
  root.addEventListener("blur", letGo);
  root.addEventListener("click", onClick);
  draw();

  return {
    update(next) {
      o = { ...o, ...next };
      draw();
    },
    reset,
    destroy() {
      clearTimeout(timer);
      run?.cancel();
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointerup", letGo);
      root.removeEventListener("pointercancel", letGo);
      root.removeEventListener("lostpointercapture", letGo);
      root.removeEventListener("keydown", onKeyDown);
      root.removeEventListener("keyup", onKeyUp);
      root.removeEventListener("blur", letGo);
      root.removeEventListener("click", onClick);
      root.replaceChildren();
    },
  };
}
