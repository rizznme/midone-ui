// Written by npm run sync from registry/core/illustration.ts: change it there.
// Illustrations: sixteen dishes and drinks drawn on a 64 x 64 grid (fine lines, 1px on screen at any size), each a fill in its own
// lively food color (the art-* tokens in theme.css) with a line a step darker, made to sit
// on a tinted tile (the Illustration component's tint). One source for every stack: the
// markup inside an <svg viewBox="0 0 64 64">. Class names are written out in full so
// Tailwind finds them.

const C = {
  bun: "fill-art-bun stroke-art-bun-line",
  yellow: "fill-art-yellow stroke-art-yellow-line",
  orange: "fill-art-orange stroke-art-orange-line",
  brown: "fill-art-brown stroke-art-brown-line",
  coffee: "fill-art-coffee stroke-art-coffee-line",
  red: "fill-art-red stroke-art-red-line",
  pink: "fill-art-pink stroke-art-pink-line",
  green: "fill-art-green stroke-art-green-line",
  cream: "fill-art-cream stroke-art-cream-line",
  blue: "fill-art-blue stroke-art-blue-line",
  glass: "fill-art-blue/25 stroke-art-blue-line",
} as const;
const SHADOW = `<ellipse cx="32" cy="54" rx="18" ry="2.2" class="fill-art-ink/12" stroke="none"/>`;
const SHINE = (d: string) => `<path d="${d}" class="stroke-white/70" stroke-width="1.4" fill="none"/>`;
const STEAM = `<path d="M27 15c-1.8-1.7 1.8-3.3 0-5s1.8-3.3 0-5M35 15c-1.8-1.7 1.8-3.3 0-5s1.8-3.3 0-5" class="stroke-art-ink/30" stroke-width="1.3" fill="none"/>`;
// A bowl seen at a tilt: its body and rim; the contents go on the rim's ellipse.
const BOWL = (inner: string) =>
  `<path d="M11 33c0 9.4 9.4 17 21 17s21-7.6 21-17Z" class="${C.cream}"/>${inner}<path d="M11 33c0 9.4 9.4 17 21 17s21-7.6 21-17" class="stroke-art-cream-line" fill="none"/><path d="M17 41c2.6 3.4 6.6 5.6 11 6.2" class="stroke-white/70" stroke-width="1.4" fill="none"/>`;
const RIM = (fill: string) => `<ellipse cx="32" cy="33" rx="21" ry="6" class="${C.cream}"/><ellipse cx="32" cy="33" rx="18" ry="4.4" class="${fill}"/>`;
const sprinkle = (x: number, y: number, r: number, cls: string) =>
  `<rect x="${x - 0.75}" y="${y - 2}" width="1.5" height="4" rx=".75" transform="rotate(${r} ${x} ${y})" class="${cls}" stroke="none"/>`;
// An ellipse as a path, so holes can be cut from it.
const ell = (cx: number, cy: number, rx: number, ry: number) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;
const wavy = (cx: number, cy: number, rx: number, ry: number) =>
  "M" +
  Array.from({ length: 96 }, (_, i) => {
    const a = (i / 96) * Math.PI * 2;
    const k = 1 + 0.05 * Math.sin(a * 7) + (Math.sin(a) > 0.2 ? 0.07 * Math.max(0, Math.sin(a * 3.5 + 1)) : 0);
    return `${(cx + Math.cos(a) * rx * k).toFixed(2)} ${(cy + Math.sin(a) * ry * k).toFixed(2)}`;
  }).join("L") +
  "Z";

export type IllustrationName =
  | "burger" | "latte" | "fries" | "pasta" | "donut" | "milkshake" | "sandwich" | "curry"
  | "wings" | "hotdog" | "cupcake" | "lemonade" | "coldbrew" | "noodles" | "salad" | "tea";

/** The markup of each illustration, for inside <svg viewBox="0 0 64 64">. */
export const ILLUSTRATIONS: Record<IllustrationName, string> = {
  burger: `${SHADOW}
    <path d="M13 42h38a1 1 0 0 1 1 1v1.5a5.5 5.5 0 0 1-5.5 5.5h-29A5.5 5.5 0 0 1 12 44.5V43a1 1 0 0 1 1-1Z" class="${C.bun}"/>
    <rect x="11" y="35" width="42" height="7" rx="3.5" class="${C.brown}"/>
    <path d="M11 33.4h42a1 1 0 0 1 1 1v1.4a1 1 0 0 1-1 1h-5.2v2.6a1.7 1.7 0 0 1-3.4 0v-2.6h-10v4.1a1.7 1.7 0 0 1-3.4 0v-4.1h-8.6v1.8a1.7 1.7 0 0 1-3.4 0v-1.8H11a1 1 0 0 1-1-1v-1.4a1 1 0 0 1 1-1Z" class="${C.yellow}"/>
    <rect x="13" y="30.2" width="38" height="3.4" rx="1.7" class="${C.red}"/>
    <path d="M9 28.6c0-1.6 1.6-2.4 3-1.6 1.2-1.6 3.4-1.6 4.6 0 1.2-1.6 3.4-1.6 4.6 0 1.2-1.6 3.4-1.6 4.6 0 1.2-1.6 3.4-1.6 4.6 0 1.2-1.6 3.4-1.6 4.6 0 1.2-1.6 3.4-1.6 4.6 0 1.2-1.6 3.4-1.6 4.6 0 1.4-.8 3 0 3 1.6 0 1.4-1 2.6-2.4 2.6H11.4C10 31.2 9 30 9 28.6Z" class="${C.green}"/>
    <path d="M12 27.4C12 17 21 11 32 11s20 6 20 16.4a1.6 1.6 0 0 1-1.6 1.6H13.6a1.6 1.6 0 0 1-1.6-1.6Z" class="${C.bun}"/>
    ${SHINE("M17.5 21c1.8-3.6 5.4-6 9.5-6.6")}
    <ellipse cx="25" cy="18.5" rx="1.7" ry=".85" transform="rotate(-25 25 18.5)" class="${C.cream}" stroke-width=".8"/>
    <ellipse cx="32" cy="15.8" rx="1.7" ry=".85" class="${C.cream}" stroke-width=".8"/>
    <ellipse cx="39" cy="18.5" rx="1.7" ry=".85" transform="rotate(25 39 18.5)" class="${C.cream}" stroke-width=".8"/>
    <ellipse cx="28.5" cy="22.6" rx="1.7" ry=".85" transform="rotate(12 28.5 22.6)" class="${C.cream}" stroke-width=".8"/>
    <ellipse cx="36.2" cy="22.8" rx="1.7" ry=".85" transform="rotate(-12 36.2 22.8)" class="${C.cream}" stroke-width=".8"/>`,

  latte: `${SHADOW}
    <ellipse cx="32" cy="49.5" rx="20" ry="4.6" class="${C.cream}"/>
    <ellipse cx="32" cy="49" rx="11" ry="2.3" class="fill-art-ink/8 stroke-art-cream-line"/>
    <path d="M46.4 27h2a6.3 6.3 0 0 1 0 12.6h-3.3M46 30.4h2.3a2.9 2.9 0 0 1 0 5.8h-2.8" class="stroke-art-cream-line" fill="none"/>
    <path d="M17 23.5l2.8 20.7a6 6 0 0 0 5.95 5.2h12.5a6 6 0 0 0 5.95-5.2L47 23.5Z" class="${C.cream}"/>
    ${SHINE("M20.6 29l1.8 13.4")}
    <ellipse cx="32" cy="23.5" rx="15" ry="5" class="${C.cream}"/>
    <ellipse cx="32" cy="24" rx="12.4" ry="3.8" class="${C.coffee}"/>
    <path d="M32 26.6c-3.2-1.5-5.1-2.9-5.1-4.4a2.2 2.2 0 0 1 4.25-.85.95.95 0 0 0 1.7 0 2.2 2.2 0 0 1 4.25.85c0 1.5-1.9 2.9-5.1 4.4Z" class="fill-art-cream" stroke="none"/>
    ${STEAM}`,

  fries: `${SHADOW}
    <rect x="21" y="13" width="4" height="22" rx="1.2" transform="rotate(-14 23 24)" class="${C.yellow}"/>
    <rect x="27" y="10" width="4" height="24" rx="1.2" transform="rotate(-5 29 22)" class="${C.yellow}"/>
    <rect x="33" y="11" width="4" height="23" rx="1.2" transform="rotate(6 35 22)" class="${C.yellow}"/>
    <rect x="38.5" y="14" width="4" height="21" rx="1.2" transform="rotate(16 40.5 24)" class="${C.yellow}"/>
    <rect x="24" y="16" width="4" height="20" rx="1.2" transform="rotate(4 26 26)" class="${C.yellow}"/>
    <rect x="35.5" y="17" width="4" height="19" rx="1.2" transform="rotate(-8 37.5 26)" class="${C.yellow}"/>
    <path d="M18 30q14 6 28 0l-3.4 20a3 3 0 0 1-3 2.5H24.4a3 3 0 0 1-3-2.5Z" class="${C.red}"/>
    <path d="M20.6 38.6q11.4 4 22.8 0" class="stroke-art-cream" stroke-width="1.8" fill="none"/>
    ${SHINE("M22.5 36l1.8 11")}`,

  pasta: `${SHADOW}
    ${BOWL(RIM(C.yellow))}
    <path d="M17 32.5c3-1.5 5 1.5 8 0s5 1.5 8 0 5 1.5 8 0 5 1.5 6.5.5M19 35c3-1.4 5 1.4 8 0s5 1.4 8 0 5 1.4 8 0" class="stroke-art-yellow-line" fill="none" stroke-width=".8"/>
    <path d="M22 30.5c0-3 4.4-5 10-5s10 2 10 5c0 2-4.4 3.4-10 3.4s-10-1.4-10-3.4Z" class="${C.red}"/>
    <circle cx="27" cy="28" r="3.6" class="${C.brown}"/>
    <circle cx="36" cy="27.4" r="3.6" class="${C.brown}"/>
    <circle cx="31.6" cy="31" r="3.4" class="${C.brown}"/>
    <path d="M38.5 22.5c2.6-1.6 5-.6 5.4 1.6-2.4 1.2-4.6.6-5.4-1.6Z" class="${C.green}"/>
    <path d="M26 26.6a1.6 1.6 0 0 1 2-.6M34.8 26a1.6 1.6 0 0 1 2-.6" class="stroke-white/70" fill="none"/>`,

  donut: `${SHADOW}
    <path d="${ell(32, 36.5, 20, 14.5)}" class="${C.bun}"/>
    <path d="${ell(32, 33, 20, 14.5)}${ell(32, 31.5, 6.6, 4.8)}" fill-rule="evenodd" class="${C.bun}"/>
    <path d="${wavy(32, 31.5, 15.5, 11)}${ell(32, 30.5, 6.2, 4.4)}" fill-rule="evenodd" class="${C.pink}"/>
    <path d="M25.9 32.2a6.4 4.6 0 0 0 12.2 0" class="stroke-art-bun-line" fill="none"/>
    ${sprinkle(22, 27, 30, "fill-art-blue")}${sprinkle(27, 24, -20, "fill-art-green")}${sprinkle(38, 24.5, 50, "fill-art-yellow")}${sprinkle(42, 30, -35, "fill-art-blue")}
    ${sprinkle(40, 36.5, 15, "fill-art-green")}${sprinkle(24.5, 35.5, -55, "fill-art-yellow")}${sprinkle(31, 38.5, 80, "fill-art-blue")}${sprinkle(34.5, 25, 10, "fill-art-cream")}
    ${sprinkle(20.5, 32, 70, "fill-art-cream")}${sprinkle(44, 33, 5, "fill-art-red")}
    ${SHINE("M17 28.5c1.5-3.4 4.6-5.8 8.4-6.9")}`,

  milkshake: `${SHADOW}
    <rect x="34" y="5" width="3" height="22" rx="1.5" transform="rotate(14 35.5 16)" class="${C.red}"/>
    <path d="M21 24h22l-2.8 25.6a3 3 0 0 1-3 2.7h-10.4a3 3 0 0 1-3-2.7Z" class="${C.brown}"/>
    <path d="M22 31h20" class="stroke-art-brown-line" fill="none"/>
    ${SHINE("M24.5 34l1.4 14")}
    <path d="M19.5 25.5c-1.6-3 .4-5.6 3.2-5.2.2-3.4 3.6-5.2 6.4-3.4 1.6-2.8 5.6-2.8 7 .2 2.8-1.4 6 .6 5.6 3.4 2.8-.2 4 2.8 2.4 5Z" class="${C.cream}"/>
    <circle cx="35" cy="14.5" r="3" class="${C.red}"/>
    <path d="M35.4 11.6c.6-2.2 2-3.4 3.6-3.8" class="stroke-art-green-line" fill="none"/>
    <path d="M24 24.2c1.2-.8 2.4-.8 3.6 0M29.4 22.4c1.2-.8 2.4-.8 3.6 0" class="stroke-art-cream-line" fill="none" stroke-width=".8"/>`,

  sandwich: `${SHADOW}
    <rect x="13" y="42" width="38" height="7" rx="2.5" class="${C.bun}"/>
    <rect x="15" y="43" width="34" height="4.5" rx="1.5" class="fill-art-cream" stroke="none"/>
    <path d="M12 39.5c1.6-1.6 3.2 1.6 4.8 0s3.2 1.6 4.8 0 3.2 1.6 4.8 0 3.2 1.6 4.8 0 3.2 1.6 4.8 0 3.2 1.6 4.8 0 3.2 1.6 4.8 0 2.4.6 2.4.6v2.6H12Z" class="${C.green}"/>
    <rect x="12.5" y="35" width="39" height="4" rx="2" class="${C.pink}"/>
    <rect x="13.5" y="31.4" width="37" height="3.6" rx="1.8" class="${C.red}"/>
    <path d="M12 28h40v2.4a1 1 0 0 1-1 1H13a1 1 0 0 1-1-1Z" class="${C.yellow}"/>
    <rect x="13" y="20" width="38" height="8" rx="2.5" class="${C.bun}"/>
    <rect x="15" y="21" width="34" height="5.5" rx="1.5" class="fill-art-cream" stroke="none"/>
    <path d="M32 21V9" class="stroke-art-brown-line" fill="none" stroke-width="1.2"/>
    <circle cx="32" cy="9.5" r="2.8" class="${C.green}"/>
    <circle cx="32" cy="9.5" r="1" class="fill-art-red" stroke="none"/>`,

  curry: `${SHADOW}
    ${BOWL(RIM(C.orange))}
    <path d="M22 31.5l3-1.4 2.2 2.2-2.6 1.6ZM33.5 29.5l3.4-.6 1 2.8-3.2.8ZM39 33.4l2.6-1.6 1.6 2.2-2.6 1.4Z" class="${C.cream}"/>
    <path d="M28.5 34.5l2.6-1.2 1.6 2-2.6 1.2Z" class="${C.brown}"/>
    <path d="M25 28.5c1.8-1.4 3.6-.8 4 .8-1.8.8-3.2.6-4-.8ZM36.5 35c1.6-1.2 3.4-.4 3.6 1.2-1.8.6-3 .2-3.6-1.2Z" class="${C.green}"/>
    <path d="M27 21c-1.8-1.7 1.8-3.3 0-5s1.8-3.3 0-5M36 21c-1.8-1.7 1.8-3.3 0-5s1.8-3.3 0-5" class="stroke-art-ink/30" stroke-width="1.3" fill="none"/>`,

  wings: `${SHADOW}
    <ellipse cx="32" cy="42" rx="22" ry="8" class="${C.cream}"/>
    <ellipse cx="32" cy="41.4" rx="17" ry="5.6" class="fill-art-ink/5 stroke-art-cream-line"/>
    <g transform="rotate(-25 22 32)"><rect x="21" y="18" width="3" height="10" rx="1.5" class="${C.cream}"/><circle cx="21.6" cy="17.6" r="2" class="${C.cream}"/><circle cx="24" cy="17.8" r="2" class="${C.cream}"/><ellipse cx="22.5" cy="33" rx="6.5" ry="8.5" class="${C.orange}"/></g>
    <g transform="rotate(20 42 32)"><rect x="40.5" y="18" width="3" height="10" rx="1.5" class="${C.cream}"/><circle cx="41" cy="17.6" r="2" class="${C.cream}"/><circle cx="43.4" cy="17.8" r="2" class="${C.cream}"/><ellipse cx="42" cy="33" rx="6.5" ry="8.5" class="${C.orange}"/></g>
    <g transform="rotate(-4 32 36)"><rect x="30.5" y="20" width="3" height="11" rx="1.5" class="${C.cream}"/><circle cx="31" cy="19.6" r="2" class="${C.cream}"/><circle cx="33.4" cy="19.8" r="2" class="${C.cream}"/><ellipse cx="32" cy="37" rx="7" ry="8.6" class="${C.orange}"/></g>
    ${SHINE("M28 33c.6-2.6 2.2-4.4 4.2-5")}
    <path d="M44 43.5c2.4-2.8 6-2.6 7.4 0-2.6 1.8-5.4 1.8-7.4 0Z" class="${C.green}"/>`,

  hotdog: `${SHADOW}
    <path d="M9 36c0-4 3-6 7-6h32c4 0 7 2 7 6v2c0 5-3.6 8-8 8H17c-4.4 0-8-3-8-8Z" class="${C.bun}"/>
    <rect x="8" y="29" width="48" height="8" rx="4" class="${C.red}"/>
    <path d="M12 31.6c2.4-2.2 4.4 2.2 6.8 0s4.4 2.2 6.8 0 4.4 2.2 6.8 0 4.4 2.2 6.8 0 4.4 2.2 6.8 0 4.4 2.2 6.8 0" class="stroke-art-yellow" stroke-width="1.8" fill="none"/>
    <path d="M11 37c0 4 2.6 6.4 6 6.4h30c3.4 0 6-2.4 6-6.4" class="stroke-art-bun-line" fill="none"/>
    ${SHINE("M14.5 41c1.6 1.4 3.4 2 5.5 2")}
    <path d="M10 33.4a2 2 0 0 1 1.4-2.6" class="stroke-white/70" fill="none" stroke-width="1.2"/>`,

  cupcake: `${SHADOW}
    <path d="M19 33h26l-3 17a3 3 0 0 1-3 2.5H25a3 3 0 0 1-3-2.5Z" class="${C.pink}"/>
    <path d="M24.5 34l1.2 18M29.5 34l.6 18.4M34.5 34l-.6 18.4M39.5 34l-1.2 18" class="stroke-art-pink-line" fill="none" stroke-width=".8"/>
    <path d="M17 33.5c-1-3.4 1.6-5.6 4.6-5.2-.4-3.6 3-5.6 6-4.6.6-3.6 5.2-4.8 7.6-2 2.6-1.4 5.6.4 5.4 3.4 3.4-.2 5 3 3.6 5.6 2.4.8 2.6 3.4.8 4.8Z" class="${C.brown}"/>
    <path d="M20 31.5c3.6 1 7.6-.4 10.4.4s7 1 10.6-.6M24 27c3.2.8 6.2-.6 8.6.2s4.6.4 6.4-.6" class="stroke-art-brown-line" fill="none" stroke-width=".8"/>
    <circle cx="32" cy="18" r="3.2" class="${C.red}"/>
    <path d="M32.4 15c.4-2.6 1.8-4 3.6-4.6" class="stroke-art-green-line" fill="none"/>
    ${SHINE("M30.6 16.6a1.6 1.6 0 0 1 1.6-1.2")}`,

  lemonade: `${SHADOW}
    <rect x="35" y="5" width="2.6" height="22" rx="1.3" transform="rotate(12 36.3 16)" class="${C.cream}"/>
    <path d="M20 17h24l-2.6 32a3 3 0 0 1-3 2.8H25.6a3 3 0 0 1-3-2.8Z" class="${C.glass}"/>
    <path d="M20.9 26h22.2l-1.7 23a3 3 0 0 1-3 2.8H25.6a3 3 0 0 1-3-2.8Z" class="fill-art-yellow/80" stroke="none"/>
    <rect x="24" y="29" width="7" height="7" rx="1.6" transform="rotate(-12 27.5 32.5)" class="fill-white/60 stroke-art-blue-line" stroke-width=".8"/>
    <rect x="32" y="33" width="7" height="7" rx="1.6" transform="rotate(14 35.5 36.5)" class="fill-white/60 stroke-art-blue-line" stroke-width=".8"/>
    <path d="M20 17h24l-2.6 32a3 3 0 0 1-3 2.8H25.6a3 3 0 0 1-3-2.8Z" class="stroke-art-blue-line" fill="none"/>
    <circle cx="20" cy="18" r="7" class="${C.yellow}"/>
    <circle cx="20" cy="18" r="5" class="fill-art-yellow stroke-art-yellow-line" stroke-width=".8"/>
    <path d="M20 13v10M15 18h10M16.5 14.5l7 7M23.5 14.5l-7 7" class="stroke-art-yellow-line" stroke-width=".6" fill="none"/>
    ${SHINE("M24.5 22l2 24")}`,

  coldbrew: `${SHADOW}
    <rect x="34" y="6" width="3" height="22" rx="1.5" transform="rotate(10 35.5 17)" class="${C.red}"/>
    <path d="M35.2 9.5l2.6.5M34.6 13.5l2.6.5M34 17.5l2.6.5" class="stroke-art-cream" stroke-width="1.4" fill="none"/>
    <path d="M19 22h26l-2.4 27a3 3 0 0 1-3 2.7H24.4a3 3 0 0 1-3-2.7Z" class="${C.glass}"/>
    <path d="M19.9 29h24.2l-1.5 20a3 3 0 0 1-3 2.7H24.4a3 3 0 0 1-3-2.7Z" class="fill-art-coffee/90" stroke="none"/>
    <path d="M20.5 29c3.6 2 7-1 11 .6s7.6 1.6 12-.6" class="stroke-art-cream" stroke-width="1.6" fill="none"/>
    <rect x="23" y="31" width="7.5" height="7.5" rx="1.6" transform="rotate(10 26.7 34.7)" class="fill-white/45 stroke-art-blue-line" stroke-width=".8"/>
    <rect x="32" y="34" width="7.5" height="7.5" rx="1.6" transform="rotate(-12 35.7 37.7)" class="fill-white/45 stroke-art-blue-line" stroke-width=".8"/>
    <path d="M19 22h26l-2.4 27a3 3 0 0 1-3 2.7H24.4a3 3 0 0 1-3-2.7Z" class="stroke-art-blue-line" fill="none"/>
    ${SHINE("M23.4 25l1.8 22")}`,

  noodles: `${SHADOW}
    <path d="M40 8L24 30M46 10L28 31" class="stroke-art-brown-line" stroke-width="2.4" fill="none"/>
    <path d="M40 8L24 30M46 10L28 31" class="stroke-art-bun" stroke-width="1.2" fill="none"/>
    ${BOWL(RIM(C.yellow))}
    <path d="M26 30c-.6-3 .6-6 1.4-8.6M29 31c-.4-3.4 1-6.6 1.8-9.4M27.5 30.5c0-2.6 1.4-5.2 2.4-7.4" class="stroke-art-yellow-line" fill="none"/>
    <path d="M18 33c3-1.4 5 1.4 8 0s5 1.4 8 0 5 1.4 8 0 4 1 5 .4" class="stroke-art-yellow-line" fill="none" stroke-width=".8"/>
    <path d="M36 30.5c2-1.8 4.6-1.4 5.4.8-2.2 1.2-4.4.8-5.4-.8ZM39.5 34c2-1.4 4.2-.8 4.6 1.2-2 .8-3.8.4-4.6-1.2Z" class="${C.green}"/>
    <circle cx="22" cy="32.4" r="2.2" class="${C.cream}"/><circle cx="22" cy="32.4" r="1" class="fill-art-yellow" stroke="none"/>`,

  salad: `${SHADOW}
    ${BOWL(RIM(C.green))}
    <path d="M17 31c-1.4-4 2-6.6 5-5.4.6-3.6 4.8-4.4 6.6-1.8 1.6-3 6.4-3 7.6.4 3-1.6 6.6.2 6 3.6 3.2.2 4.2 3.2 2.6 5.2Z" class="${C.green}"/>
    <path d="M21 30c2-2.4 4-3.4 6.4-3.6M30 29.6c1.6-2.6 4-3.6 6.4-3.4" class="stroke-art-green-line" fill="none" stroke-width=".8"/>
    <path d="M23 27a3.6 3.6 0 0 1 7.2 0Z" class="${C.red}"/>
    <path d="M36 28.4a3.4 3.4 0 0 1 6.8 0Z" class="${C.red}"/>
    <circle cx="30.5" cy="31" r="3" class="fill-art-green/60 stroke-art-green-line"/><circle cx="30.5" cy="31" r="1.4" class="fill-art-cream" stroke="none"/>
    <circle cx="20.5" cy="32" r="2.4" class="fill-art-green/60 stroke-art-green-line"/>
    <circle cx="40" cy="32.6" r="1.6" class="${C.yellow}"/>`,

  tea: `${SHADOW}
    <ellipse cx="32" cy="49.5" rx="19" ry="4.4" class="${C.cream}"/>
    <path d="M45.6 28h2a6 6 0 0 1 0 12h-3.4M45.2 31.4h2.2a2.6 2.6 0 0 1 0 5.2h-2.6" class="stroke-art-blue-line" fill="none"/>
    <path d="M18 24l2.6 20.4a5.5 5.5 0 0 0 5.4 4.8h12a5.5 5.5 0 0 0 5.4-4.8L46 24Z" class="${C.glass}"/>
    <path d="M18.9 30.5h26.2l-1.7 13.9a5.5 5.5 0 0 1-5.4 4.8H26a5.5 5.5 0 0 1-5.4-4.8Z" class="fill-art-orange/75" stroke="none"/>
    <path d="M18 24l2.6 20.4a5.5 5.5 0 0 0 5.4 4.8h12a5.5 5.5 0 0 0 5.4-4.8L46 24" class="stroke-art-blue-line" fill="none"/>
    <path d="M37 24.5V16" class="stroke-art-ink/40" fill="none" stroke-width=".8"/>
    <rect x="34.5" y="11" width="5" height="6" rx="1" class="${C.cream}"/>
    <path d="M30 30.5c0 3 1 5 2.6 6" class="stroke-art-ink/30" fill="none" stroke-width=".8"/>
    ${SHINE("M22 29l1.6 12")}
    ${STEAM.replace(/M27 15/, "M24 18").replace(/M35 15/, "M31 18")}`,
};

/** Every illustration's name, in the order they are shown. */
export const ILLUSTRATION_NAMES = Object.keys(ILLUSTRATIONS) as IllustrationName[];
