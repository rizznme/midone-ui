// Written by npm run sync from registry/core/animated-number.ts: change it there.
// Animated Number's engine, the same in every stack: a number written out (Intl.NumberFormat) as a
// column per digit, each a reel of 0 to 9 that rolls to its new digit when the number changes.
//
// - Every reel rolls the way the number went: up when it grew, down when it fell, so 19 to 20
//   rolls the 9 on to 0 rather than back through 8, 7, ...
// - The lowest place moves first and each higher one a beat later, as a carry would.
// - A digit or sign that comes (99 to 100, a thousands comma) opens its room and fades in; one
//   that goes fades out and closes it.
// - A change in the middle of a roll carries on from where the reel is.
// - Screen readers read the number as text; the reels are hidden from them.
// - With the system set to reduce motion, the number changes at once.
//
// The wrappers own the root and give it the classes; this owns what is inside it.

export type AnimatedNumberClasses = {
  label: string;
  number: string;
  digit: string;
  digitSizer: string;
  reel: string;
  reelDigit: string;
  symbol: string;
};

export type AnimatedNumberFormat = {
  /** A locale or list of them, as Intl.NumberFormat takes ("en-US", "id-ID"). */
  locales?: string | string[];
  /** Intl.NumberFormat's options: currency, percent, decimals, compact, signDisplay, ... */
  format?: Intl.NumberFormatOptions;
};

export type AnimatedNumberHandle = {
  update: (value: number, options?: AnimatedNumberFormat) => void;
  destroy: () => void;
};

/** How long a reel rolls, the beat between places, and how long a digit takes to come or go. */
export const ROLL_MS = 700;
export const STAGGER_MS = 40;
export const ENTER_MS = 350;
const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";

type Piece = { key: string; kind: "digit" | "symbol"; text: string };

/**
 * The number as pieces with keys that stay put when it changes: the whole part counted from its
 * right end (so a new place is added on the left), the fraction from its left, the signs and
 * symbols before and after by their order.
 */
export function pieces(value: number, { locales, format }: AnimatedNumberFormat = {}): Piece[] {
  const parts = new Intl.NumberFormat(locales, format).formatToParts(value);
  const first = parts.findIndex((p) => p.type === "integer" || p.type === "nan" || p.type === "infinity");
  let last = -1;
  parts.forEach((p, i) => { if (["integer", "group", "decimal", "fraction"].includes(p.type)) last = i; });
  const before: Piece[] = [];
  const whole: { kind: Piece["kind"]; text: string }[] = [];
  const fraction: Piece[] = [];
  const after: Piece[] = [];
  let decimal: Piece | null = null;
  parts.forEach((p, i) => {
    const chars = [...p.value];
    if (first >= 0 && i < first) chars.forEach((c) => before.push({ key: `b${before.length}`, kind: "symbol", text: c }));
    else if (i > last && last >= 0) chars.forEach((c) => after.push({ key: `a${after.length}`, kind: "symbol", text: c }));
    else if (p.type === "integer") chars.forEach((c) => whole.push({ kind: /\d/.test(c) ? "digit" : "symbol", text: c }));
    else if (p.type === "group") chars.forEach((c) => whole.push({ kind: "symbol", text: c }));
    else if (p.type === "decimal") decimal = { key: "d", kind: "symbol", text: p.value };
    else if (p.type === "fraction") chars.forEach((c) => fraction.push({ key: `f${fraction.length}`, kind: /\d/.test(c) ? "digit" : "symbol", text: c }));
    else chars.forEach((c) => whole.push({ kind: "symbol", text: c }));
  });
  const wholeKeyed = whole.map((p, i) => ({ ...p, key: `w${whole.length - 1 - i}${p.kind === "digit" ? "" : "s"}` }));
  return [...before, ...wholeKeyed, ...(decimal ? [decimal] : []), ...fraction, ...after];
}

const reduced = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Takes over `root`'s content and shows `value` in it; `update` changes it, rolling. */
export function createAnimatedNumber(root: HTMLElement, classes: AnimatedNumberClasses): AnimatedNumberHandle {
  const doc = root.ownerDocument;
  const label = doc.createElement("span");
  label.className = classes.label;
  const number = doc.createElement("span");
  number.className = classes.number;
  number.setAttribute("aria-hidden", "true");
  root.replaceChildren(label, number);

  const shown = new Map<string, HTMLElement>();
  let last: number | null = null;

  const span = (cls: string, text = "") => {
    const el = doc.createElement("span");
    el.className = cls;
    if (text) el.textContent = text;
    return el;
  };

  const makeDigit = () => {
    const el = span(classes.digit);
    el.dataset.part = "digit";
    el.append(span(classes.digitSizer, "0"));
    const reel = span(classes.reel);
    // Three rounds of 0 to 9: a reel sits in the middle one and rolls into the one above or below.
    for (let i = 0; i < 30; i++) reel.append(span(classes.reelDigit, String(i % 10)));
    el.append(reel);
    return el;
  };

  const reelOf = (el: HTMLElement) => el.lastElementChild as HTMLElement;
  const at = (index: number) => `translateY(${(-index * 100) / 30}%)`;
  const setDigit = (el: HTMLElement, d: number) => {
    el.dataset.value = String(d);
    reelOf(el).style.transform = at(10 + d);
  };

  /** Where the reel shows now, as an index into its 30 digits (mid-roll too). */
  const where = (el: HTMLElement) => {
    const reel = reelOf(el);
    const step = reel.offsetHeight / 30;
    const m = new DOMMatrixReadOnly(getComputedStyle(reel).transform);
    return step ? -m.m42 / step : 10 + Number(el.dataset.value ?? 0);
  };

  const roll = (el: HTMLElement, to: number, up: boolean, delay: number) => {
    const reel = reelOf(el);
    const now = where(el);
    reel.getAnimations().forEach((a) => a.cancel());
    // The same digit in the middle round, then onward the way the number went.
    const from = now - 10 * Math.floor(now / 10) + 10;
    let target = 10 + to;
    if (up && target <= from - 1e-3) target += 10;
    if (!up && target >= from + 1e-3) target -= 10;
    setDigit(el, to);
    if (Math.abs(target - from) < 1e-3) return;
    reel.animate([{ transform: at(from) }, { transform: at(target) }], { duration: ROLL_MS, delay, easing: EASE, fill: "backwards" });
    // A touch of blur while it moves fast, as a real reel would.
    reel.animate([{ filter: "blur(0)" }, { filter: "blur(0.025em)", offset: 0.25 }, { filter: "blur(0)" }], { duration: ROLL_MS * 0.8, delay, easing: "ease-out" });
  };

  const enter = (el: HTMLElement, delay: number) => {
    const width = el.getBoundingClientRect().width;
    el.animate([{ width: "0px", opacity: 0 }, { width: `${width}px`, opacity: 1 }], { duration: ENTER_MS, delay, easing: EASE, fill: "backwards" });
  };

  const leave = (el: HTMLElement) => {
    el.removeAttribute("data-part");
    el.dataset.leaving = "";
    const width = el.getBoundingClientRect().width;
    const out = el.animate([{ width: `${width}px`, opacity: 1 }, { width: "0px", opacity: 0 }], { duration: ENTER_MS, easing: EASE, fill: "forwards" });
    out.onfinish = () => el.remove();
  };

  const update = (value: number, options: AnimatedNumberFormat = {}) => {
    const next = pieces(value, options);
    label.textContent = new Intl.NumberFormat(options.locales, options.format).format(value);
    // The first value is drawn as it is; so is every one with less motion asked for.
    const animate = last !== null && !reduced() && root.isConnected;
    const up = last === null || value >= last;
    last = value;

    const keys = new Set(next.map((p) => p.key + p.kind));
    for (const [k, el] of shown) {
      if (!keys.has(k)) {
        shown.delete(k);
        if (animate) leave(el);
        else el.remove();
      }
    }

    // Lowest place first: the stagger counts the digits that change from the right.
    let rank = next.filter((p) => p.kind === "digit").length;
    let prev: HTMLElement | null = null;
    for (const p of next) {
      const k = p.key + p.kind;
      let el = shown.get(k);
      const fresh = !el;
      if (!el) {
        el = p.kind === "digit" ? makeDigit() : span(classes.symbol);
        el.dataset.part ??= "symbol";
        shown.set(k, el);
      }
      const spot: ChildNode | null = prev ? prev.nextSibling : number.firstChild;
      if (spot !== el) number.insertBefore(el, spot);
      prev = el;

      if (p.kind === "digit") rank--;
      const delay = Math.min(rank, 6) * STAGGER_MS;
      if (p.kind === "symbol") {
        if (el.textContent !== p.text) el.textContent = p.text;
        if (fresh && animate) enter(el, delay);
        continue;
      }
      const d = Number(p.text);
      if (fresh) {
        if (animate) {
          // A new place rolls in from 0 while it opens.
          setDigit(el, 0);
          enter(el, delay);
          if (d !== 0) roll(el, d, up, delay);
        } else setDigit(el, d);
      } else if (Number(el.dataset.value) !== d) {
        if (animate) roll(el, d, up, delay);
        else {
          reelOf(el).getAnimations().forEach((a) => a.cancel());
          setDigit(el, d);
        }
      }
    }
  };

  return {
    update,
    destroy: () => {
      root.replaceChildren();
      shown.clear();
    },
  };
}
