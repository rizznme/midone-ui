// Written by npm run sync from registry/core/image-compare.ts: change it there.
// Image Compare's engine, the same in every stack: the "after" picture with the "before" one over it,
// cut off at a line a handle slides. Drag anywhere on it, or the handle, or use the keys.
//
// - A slider to screen readers ("Before and after", how much of the before shows), both pictures
//   with their own alt text.
// - Keys on the handle: arrows by 1%, Page Up and Page Down by 10%, Home and End to the edges.
// - The first time it comes into view, the line leans a little and back, to say it moves; not with
//   the system set to reduce motion, and not after it has been touched.
//
// The wrappers own the root and give it the classes; this owns what is inside it.

export type ImageCompareClasses = { image: string; before: string; line: string; handle: string; tag: string };

export type ImageComparePicture = { src: string; alt: string };

export type ImageCompareOptions = {
  before: ImageComparePicture;
  after: ImageComparePicture;
  /** Where the line starts, from 0 (all after) to 100 (all before). */
  value?: number;
  /** The words in the corners. Empty strings hide them. */
  labels?: [string, string];
  onValueChange?: (value: number) => void;
};

export type ImageCompareHandle = { update: (options: Partial<ImageCompareOptions>) => void; destroy: () => void };

const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const ARROWS = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18-6-6 6-6"/><path d="m15 6 6 6-6 6"/></svg>';

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, className: string, attrs: Record<string, string> = {}) => {
  const node = document.createElement(tag);
  node.className = className;
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
};

export function createImageCompare(root: HTMLElement, classes: ImageCompareClasses, initial: ImageCompareOptions): ImageCompareHandle {
  let o = { value: 50, labels: ["Before", "After"] as [string, string], ...initial };
  const after = el("img", classes.image, { draggable: "false" });
  const before = el("img", classes.before, { draggable: "false" });
  const line = el("div", classes.line, { "aria-hidden": "true" });
  const handle = el("div", classes.handle, { role: "slider", tabindex: "0", "aria-label": "Before and after", "aria-valuemin": "0", "aria-valuemax": "100" });
  handle.innerHTML = ARROWS;
  const left = el("span", `${classes.tag} left-3`, { "aria-hidden": "true" });
  const right = el("span", `${classes.tag} right-3`, { "aria-hidden": "true" });
  root.replaceChildren(after, before, left, right, line, handle);

  function place(v: number) {
    before.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
    line.style.left = `${v}%`;
    handle.style.left = `${v}%`;
    // A tag gives way to the line coming over it.
    left.style.opacity = v < 22 ? "0" : "";
    right.style.opacity = v > 78 ? "0" : "";
  }
  function draw() {
    after.src = o.after.src;
    after.alt = o.after.alt;
    before.src = o.before.src;
    before.alt = o.before.alt;
    [left.textContent, right.textContent] = o.labels;
    left.hidden = !o.labels[0];
    right.hidden = !o.labels[1];
    handle.setAttribute("aria-valuenow", String(Math.round(o.value)));
    handle.setAttribute("aria-valuetext", `${Math.round(o.value)}% before`);
    place(o.value);
  }
  function set(v: number) {
    const next = Math.min(100, Math.max(0, v));
    if (next === o.value) return;
    o.value = next;
    draw();
    o.onValueChange?.(next);
  }

  let touched = false;
  let dragging = false;
  const at = (x: number) => {
    const box = root.getBoundingClientRect();
    return ((x - box.left) / (box.width || 1)) * 100;
  };
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    touched = dragging = true;
    root.setPointerCapture(e.pointerId);
    handle.toggleAttribute("data-dragging", true);
    handle.focus({ preventScroll: true });
    set(at(e.clientX));
    e.preventDefault();
  };
  const onMove = (e: PointerEvent) => dragging && set(at(e.clientX));
  const onUp = () => {
    dragging = false;
    handle.removeAttribute("data-dragging");
  };
  const onKey = (e: KeyboardEvent) => {
    const moves: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 };
    if (e.key in moves) set(o.value + moves[e.key]);
    else if (e.key === "Home") set(0);
    else if (e.key === "End") set(100);
    else return;
    touched = true;
    e.preventDefault();
  };

  // The lean, once, when it first shows: the value goes out and back on its own, without telling
  // onValueChange (nothing was chosen).
  let frame = 0;
  const seen = typeof IntersectionObserver !== "undefined"
    ? new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        seen?.disconnect();
        if (touched || reduced()) return;
        const start = performance.now();
        const from = o.value;
        const tick = (now: number) => {
          if (touched) return place(o.value);
          const t = Math.min(1, (now - start) / 1100);
          place(from - Math.sin(t * Math.PI) * 9 * (1 - t * 0.3));
          if (t < 1) frame = requestAnimationFrame(tick);
          else place(o.value);
        };
        frame = requestAnimationFrame(tick);
      }, { threshold: 0.6 })
    : null;
  seen?.observe(root);

  root.addEventListener("pointerdown", onDown);
  root.addEventListener("pointermove", onMove);
  root.addEventListener("pointerup", onUp);
  root.addEventListener("pointercancel", onUp);
  handle.addEventListener("keydown", onKey);
  draw();

  return {
    update(next) {
      o = { ...o, ...next };
      draw();
    },
    destroy() {
      cancelAnimationFrame(frame);
      seen?.disconnect();
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
      root.replaceChildren();
    },
  };
}
