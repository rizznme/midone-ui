// Written by npm run sync from registry/core/range-histogram.ts: change it there.
// Range Histogram's engine, the same in every stack: two thumbs pick a range on a track, over a
// histogram of how the values spread; the bars inside the range light up as the thumbs move.
//
// - Two sliders to screen readers ("Lowest" and "Highest", with the label), each with its value.
// - Keys on a thumb: arrows step, Page Up and Page Down by a tenth, Home and End to its limits.
//   The thumbs never pass each other.
// - A press on the track takes the nearer thumb there.
// - The first time it shows, the bars grow from the floor one after another; not with the system set
//   to reduce motion.
//
// The wrappers own the root and give it the classes; this owns what is inside it.

export type RangeHistogramClasses = { head: string; label: string; value: string; bars: string; bar: string; control: string; track: string; range: string; thumb: string };

export type RangeHistogramOptions = {
  label: string;
  /** How many values fall in each equal slice of min to max: one bar each. */
  bars: number[];
  min?: number;
  max?: number;
  step?: number;
  value?: [number, number];
  /** Before each number in the readout: "$". */
  prefix?: string;
  onValueChange?: (value: [number, number]) => void;
};

export type RangeHistogramHandle = { update: (options: Partial<RangeHistogramOptions>) => void; destroy: () => void };

const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
let uid = 0;

const el = (tag: string, className: string, attrs: Record<string, string> = {}) => {
  const node = document.createElement(tag);
  node.className = className;
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
};

export function createRangeHistogram(root: HTMLElement, classes: RangeHistogramClasses, initial: RangeHistogramOptions): RangeHistogramHandle {
  let o = { min: 0, max: 100, step: 1, prefix: "", ...initial } as Required<Omit<RangeHistogramOptions, "onValueChange">> & Pick<RangeHistogramOptions, "onValueChange">;
  if (!initial.value) o.value = [o.min, o.max];
  const id = `midone-range-histogram-${++uid}`;
  const head = el("div", classes.head);
  const label = el("span", classes.label, { id: `${id}-label` });
  const readout = el("output", classes.value);
  head.append(label, readout);
  const bars = el("div", classes.bars, { "aria-hidden": "true" });
  const control = el("div", classes.control);
  const track = el("div", classes.track);
  const range = el("div", classes.range);
  const thumbs = [0, 1].map((i) => el("div", classes.thumb, { role: "slider", tabindex: "0", "aria-label": i ? "Highest" : "Lowest", "aria-describedby": `${id}-label` }));
  track.append(range, ...thumbs);
  control.append(track);
  root.replaceChildren(head, bars, control);

  const span = () => o.max - o.min || 1;
  const pct = (v: number) => ((v - o.min) / span()) * 100;
  const snap = (v: number) => Math.min(o.max, Math.max(o.min, Math.round((v - o.min) / o.step) * o.step + o.min));
  const text = (v: number) => `${o.prefix}${Number(v.toFixed(6)).toLocaleString("en-US")}`;

  let drawnBars = "";
  function drawBars() {
    const key = o.bars.join(",");
    if (key === drawnBars) return;
    drawnBars = key;
    const top = Math.max(1, ...o.bars);
    bars.replaceChildren(...o.bars.map((n) => {
      const bar = el("span", classes.bar);
      bar.style.height = `${(n / top) * 100}%`;
      return bar;
    }));
  }
  function draw() {
    drawBars();
    const [a, b] = o.value;
    label.textContent = o.label;
    readout.textContent = `${text(a)} – ${text(b)}`;
    range.style.insetInlineStart = `${pct(a)}%`;
    range.style.width = `${pct(b) - pct(a)}%`;
    thumbs.forEach((t, i) => {
      const v = o.value[i];
      t.style.insetInlineStart = `${pct(v)}%`;
      t.setAttribute("aria-valuemin", String(i ? a : o.min));
      t.setAttribute("aria-valuemax", String(i ? o.max : b));
      t.setAttribute("aria-valuenow", String(v));
      t.setAttribute("aria-valuetext", text(v));
    });
    // A bar is lit when the middle of its slice is inside the range.
    const n = o.bars.length;
    [...bars.children].forEach((bar, i) => {
      const middle = o.min + ((i + 0.5) / n) * span();
      bar.toggleAttribute("data-in", middle >= a && middle <= b);
    });
  }
  function set(i: number, v: number) {
    const next: [number, number] = [...o.value];
    next[i] = i ? Math.max(next[0], snap(v)) : Math.min(next[1], snap(v));
    if (next[0] === o.value[0] && next[1] === o.value[1]) return;
    o.value = next;
    draw();
    o.onValueChange?.(next);
  }

  let active = -1;
  const at = (x: number) => {
    const box = track.getBoundingClientRect();
    // Right to left, the track counts from its right end.
    return o.min + ((getComputedStyle(track).direction === "rtl" ? box.right - x : x - box.left) / (box.width || 1)) * span();
  };
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    const v = at(e.clientX);
    const hit = thumbs.indexOf(e.target as HTMLElement);
    active = hit >= 0 ? hit : Math.abs(v - o.value[0]) <= Math.abs(v - o.value[1]) ? 0 : 1;
    control.setPointerCapture(e.pointerId);
    thumbs[active].toggleAttribute("data-dragging", true);
    thumbs[active].focus({ preventScroll: true });
    set(active, v);
    e.preventDefault();
  };
  const onMove = (e: PointerEvent) => active >= 0 && set(active, at(e.clientX));
  const onUp = () => {
    if (active >= 0) thumbs[active].removeAttribute("data-dragging");
    active = -1;
  };
  const keys = thumbs.map((_, i) => (e: KeyboardEvent) => {
    const big = Math.max(o.step, span() / 10);
    const side = getComputedStyle(track).direction === "rtl" ? -1 : 1;
    const moves: Record<string, number> = { ArrowRight: o.step * side, ArrowUp: o.step, ArrowLeft: -o.step * side, ArrowDown: -o.step, PageUp: big, PageDown: -big };
    if (e.key in moves) set(i, o.value[i] + moves[e.key]);
    else if (e.key === "Home") set(i, i ? o.value[0] : o.min);
    else if (e.key === "End") set(i, i ? o.max : o.value[1]);
    else return;
    e.preventDefault();
  });

  // The bars grow in, once, when it first shows.
  const seen = typeof IntersectionObserver !== "undefined"
    ? new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        seen?.disconnect();
        if (reduced()) return;
        [...bars.children].forEach((bar, i) =>
          (bar as HTMLElement).animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 520, delay: i * 18, easing: EASE, fill: "backwards" }),
        );
      }, { threshold: 0.4 })
    : null;
  seen?.observe(root);

  control.addEventListener("pointerdown", onDown);
  control.addEventListener("pointermove", onMove);
  control.addEventListener("pointerup", onUp);
  control.addEventListener("pointercancel", onUp);
  thumbs.forEach((t, i) => t.addEventListener("keydown", keys[i]));
  o.value = [snap(o.value[0]), snap(o.value[1])];
  draw();

  return {
    update(next) {
      o = { ...o, ...next };
      o.value = [snap(o.value[0]), snap(o.value[1])];
      draw();
    },
    destroy() {
      seen?.disconnect();
      control.removeEventListener("pointerdown", onDown);
      control.removeEventListener("pointermove", onMove);
      control.removeEventListener("pointerup", onUp);
      control.removeEventListener("pointercancel", onUp);
      root.replaceChildren();
    },
  };
}
