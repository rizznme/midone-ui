// Written by npm run sync from registry/core/elastic-slider.ts: change it there.
// Elastic Slider's engine, the same in every stack: one value on a track. Dragged past either end,
// the track stretches like rubber (more pull, less stretch) and springs back when let go. While it is
// dragged or has focus a tag over the thumb shows the value and sways with the drag's speed.
//
// - A slider to screen readers (role, aria-valuenow, aria-valuetext), its label named.
// - Keys: arrows step, Page Up and Page Down by a tenth, Home and End to the ends.
// - With the system set to reduce motion, no stretch and no sway.
//
// The wrappers own the root and give it the classes; this owns what is inside it.

export type ElasticSliderClasses = {
  head: string;
  label: string;
  value: string;
  control: string;
  track: string;
  range: string;
  thumb: string;
  tag: string;
};

export type ElasticSliderOptions = {
  label: string;
  value?: number;
  min?: number;
  max?: number;
  step?: number;
  /** After the number, in the readout and the tag: "%", " px". */
  suffix?: string;
  /** Submits the value with a form under this name. */
  name?: string;
  disabled?: boolean;
  onValueChange?: (value: number) => void;
};

export type ElasticSliderHandle = { update: (options: Partial<ElasticSliderOptions>) => void; destroy: () => void };

/** How far the track may stretch at most, and the spring it comes back with. */
const MAX_STRETCH = 36;
const SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";
const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
let uid = 0;

const el = (tag: string, className: string, attrs: Record<string, string> = {}) => {
  const node = document.createElement(tag);
  node.className = className;
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
};

export function createElasticSlider(root: HTMLElement, classes: ElasticSliderClasses, initial: ElasticSliderOptions): ElasticSliderHandle {
  let o: Required<Omit<ElasticSliderOptions, "onValueChange" | "name">> & Pick<ElasticSliderOptions, "onValueChange" | "name"> = {
    value: 0, min: 0, max: 100, step: 1, suffix: "", disabled: false, ...initial,
  };
  const id = `midone-elastic-${++uid}`;
  const head = el("div", classes.head);
  const label = el("span", classes.label, { id: `${id}-label` });
  const readout = el("output", classes.value, { "aria-hidden": "true" });
  head.append(label, readout);
  const control = el("div", classes.control);
  const track = el("div", classes.track);
  const range = el("div", classes.range);
  const thumb = el("div", classes.thumb, { role: "slider", tabindex: "0", "aria-labelledby": `${id}-label`, "aria-orientation": "horizontal" });
  const tag = el("span", classes.tag, { "aria-hidden": "true" });
  const input = el("input", "", { type: "hidden" }) as HTMLInputElement;
  thumb.append(tag);
  track.append(range, thumb);
  control.append(track);
  root.replaceChildren(head, control, input);

  const clamp = (v: number) => Math.min(o.max, Math.max(o.min, v));
  const snap = (v: number) => clamp(Math.round((v - o.min) / o.step) * o.step + o.min);
  const text = (v: number) => `${Number(v.toFixed(6))}${o.suffix}`;
  const pct = () => ((o.value - o.min) / (o.max - o.min || 1)) * 100;
  // Right to left: the value grows from the right, and the arrow keys follow what the eye sees.
  const rtl = () => getComputedStyle(root).direction === "rtl";

  function draw() {
    label.textContent = o.label;
    readout.textContent = text(o.value);
    tag.textContent = text(o.value);
    range.style.width = `${pct()}%`;
    thumb.style.insetInlineStart = `${pct()}%`;
    thumb.setAttribute("aria-valuemin", String(o.min));
    thumb.setAttribute("aria-valuemax", String(o.max));
    thumb.setAttribute("aria-valuenow", String(o.value));
    thumb.setAttribute("aria-valuetext", text(o.value));
    thumb.tabIndex = o.disabled ? -1 : 0;
    root.toggleAttribute("data-disabled", o.disabled);
    input.name = o.name ?? "";
    input.disabled = !o.name;
    input.value = String(o.value);
  }

  function set(v: number) {
    const next = snap(v);
    if (next === o.value) return;
    o.value = next;
    draw();
    o.onValueChange?.(next);
  }

  // The stretch: pulled `over` px past an end, the track grows by a rubber band's amount of it,
  // anchored at the other end.
  let stretched = 0;
  function stretch(over: number) {
    if (reduced()) return;
    const amount = Math.sign(over) * MAX_STRETCH * (1 - Math.exp(-Math.abs(over) / 80));
    stretched = amount;
    const width = track.getBoundingClientRect().width || 1;
    track.style.transformOrigin = amount > 0 ? "left center" : "right center";
    track.style.transform = `scaleX(${1 + Math.abs(amount) / width})`;
    // The thumb stays round: it rides the stretched end, unscaled. (Its centering is the CSS
    // translate property, apart from transform.)
    thumb.style.transform = `scaleX(${width / (width + Math.abs(amount))})`;
  }
  function release() {
    if (!stretched) return;
    const from = track.style.transform;
    const thumbFrom = thumb.style.transform;
    track.style.transform = "";
    thumb.style.transform = "";
    stretched = 0;
    track.animate([{ transform: from }, { transform: "scaleX(1)" }], { duration: 480, easing: SPRING });
    thumb.animate([{ transform: thumbFrom }, { transform: "none" }], { duration: 480, easing: SPRING });
  }

  // The tag's sway: it leans against the drag, by its speed, and settles back.
  let lastX = 0;
  let lastT = 0;
  let sway = 0;
  let settle = 0;
  function lean(x: number) {
    const now = performance.now();
    const speed = lastT ? (x - lastX) / Math.max(1, now - lastT) : 0;
    lastX = x;
    lastT = now;
    if (reduced()) return;
    sway = Math.max(-14, Math.min(14, sway * 0.6 - speed * 9));
    tag.style.transform = `rotate(${sway}deg)`;
    cancelAnimationFrame(settle);
    const back = () => {
      sway *= 0.82;
      tag.style.transform = `rotate(${sway}deg)`;
      if (Math.abs(sway) > 0.2) settle = requestAnimationFrame(back);
      else tag.style.transform = "";
    };
    settle = requestAnimationFrame(back);
  }

  let dragging = false;
  function valueAt(x: number) {
    const box = track.getBoundingClientRect();
    if (x < box.left) stretch(x - box.left);
    else if (x > box.right) stretch(x - box.right);
    else if (stretched) {
      track.style.transform = "";
      thumb.style.transform = "";
      stretched = 0;
    }
    return o.min + ((rtl() ? box.right - x : x - box.left) / (box.width || 1)) * (o.max - o.min);
  }
  const onDown = (e: PointerEvent) => {
    if (o.disabled || e.button !== 0) return;
    dragging = true;
    control.setPointerCapture(e.pointerId);
    thumb.toggleAttribute("data-dragging", true);
    showTag(true);
    thumb.focus({ preventScroll: true });
    lastT = 0;
    set(valueAt(e.clientX));
    e.preventDefault();
  };
  const onMove = (e: PointerEvent) => {
    if (!dragging) return;
    set(valueAt(e.clientX));
    lean(e.clientX);
  };
  const onUp = () => {
    if (!dragging) return;
    dragging = false;
    thumb.removeAttribute("data-dragging");
    if (document.activeElement !== thumb) showTag(false);
    release();
  };
  const onKey = (e: KeyboardEvent) => {
    const big = Math.max(o.step, (o.max - o.min) / 10);
    const side = rtl() ? -1 : 1;
    const moves: Record<string, number> = { ArrowRight: o.step * side, ArrowUp: o.step, ArrowLeft: -o.step * side, ArrowDown: -o.step, PageUp: big, PageDown: -big };
    if (e.key in moves) set(o.value + moves[e.key]);
    else if (e.key === "Home") set(o.min);
    else if (e.key === "End") set(o.max);
    else return;
    e.preventDefault();
  };
  const showTag = (on: boolean) => {
    tag.toggleAttribute("data-shown", on);
    readout.toggleAttribute("data-hidden", on);
  };
  const onFocus = () => showTag(true);
  const onBlur = () => !dragging && showTag(false);

  control.addEventListener("pointerdown", onDown);
  control.addEventListener("pointermove", onMove);
  control.addEventListener("pointerup", onUp);
  control.addEventListener("pointercancel", onUp);
  thumb.addEventListener("keydown", onKey);
  thumb.addEventListener("focus", onFocus);
  thumb.addEventListener("blur", onBlur);
  o.value = snap(o.value);
  draw();

  return {
    update(next) {
      o = { ...o, ...next };
      o.value = snap(o.value);
      draw();
    },
    destroy() {
      cancelAnimationFrame(settle);
      control.removeEventListener("pointerdown", onDown);
      control.removeEventListener("pointermove", onMove);
      control.removeEventListener("pointerup", onUp);
      control.removeEventListener("pointercancel", onUp);
      root.replaceChildren();
    },
  };
}
