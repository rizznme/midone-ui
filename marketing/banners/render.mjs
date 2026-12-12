// The Midone Templates covers: one per template, as marketplaces show an item (UI8,
// ThemeForest). The name and what comes with it on the left; on the right a laptop and a phone
// drawn as white outlines with the template's real screens inside (site/assets/shots,
// phones/). The drawing is flat, turned in CSS 3D: the laptop is a lid and a deck at a right
// angle (keyboard and trackpad in outline), so each cover can show it from its own angle.
//
//   node marketing/banners/render.mjs            every cover
//   node marketing/banners/render.mjs vue        one
//
// Writes to marketing/banners/out/:
//   <id>-cover.png               3200 x 2000, the master
//   <id>-cover.jpg               1600 x 1000, the store's cards (16:10)
//   <id>-themeforest-590x300.jpg  ThemeForest's inline preview
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";
import { chromium } from "playwright";
import { STACK_LOGOS } from "../../site/lib/stack-logos.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "../..");
const OUT = join(HERE, "out");
const url = (p) => pathToFileURL(join(ROOT, p)).href;
const LOGO = pathToFileURL(join(ROOT, "../midone-vue/brand/midone-logo-white.svg")).href;

const POINTS = ["45 finished pages", "4 themes, side and top menu", "Light and dark mode", "Tailwind CSS 4", "Guides for you and your AI"];

/**
 * Each cover's drawing: where the laptop and the phone sit on the 1600 x 1000 cover (left,
 * top, width) and how each is turned (a CSS transform). ThemeForest's 1770 x 900 moves them
 * right and up a little (themeforest() below).
 */
const COVERS = [
  {
    id: "vue", name: "Midone Vue", logo: "vue", pill: "Vue 3.5 + TypeScript", shot: "theme-rubick-side-light", phone: "rubick-light",
    // Turned towards the words, seen from above its right shoulder.
    laptop: { left: 790, top: 170, width: 860, turn: "rotateX(30deg) rotateY(-28deg)" },
    phoneAt: { left: 1300, top: 470, width: 220, turn: "rotateX(18deg) rotateY(-28deg)" },
    callouts: [
      { at: [1060, 46], to: [1230, 330], value: "Vite 8", label: "Instant dev server" },
      { at: [560, 870], to: [880, 860], value: "Vue Router", label: "Each page loads on demand" },
      { at: [1250, 900], to: [1400, 850], value: "Phone ready", label: "Every page, every width" },
    ],
  },
  {
    id: "react", name: "Midone React", logo: "react", pill: "React 19 + TypeScript", shot: "theme-enigma-top-light", phone: "enigma-light",
    // On a table, seen from high above at a slant: the whole deck shows.
    laptop: { left: 880, top: 110, width: 740, turn: "rotateX(42deg) rotateZ(-26deg)" },
    phoneAt: { left: 1330, top: 600, width: 190, turn: "rotateX(42deg) rotateZ(-26deg)" },
    callouts: [
      { at: [1110, 34], to: [1300, 260], value: "React Router 7", label: "Each page loads on demand" },
      { at: [560, 800], to: [1040, 770], value: "AGENTS.md", label: "Your AI follows the rules" },
      { at: [960, 890], to: [1250, 840], value: "Vite 8", label: "Fast dev server and builds" },
    ],
  },
  {
    id: "svelte", name: "Midone Svelte", logo: "svelte", pill: "SvelteKit 3 + Svelte 5", shot: "theme-enigma-side-dark", phone: "enigma-dark",
    // Lying flat, seen from high above, turned the other way from React's.
    laptop: { left: 860, top: 120, width: 740, turn: "rotateX(40deg) rotateZ(22deg)" },
    phoneAt: { left: 820, top: 560, width: 190, turn: "rotateX(40deg) rotateZ(22deg)" },
    callouts: [
      { at: [1180, 40], to: [1250, 270], value: "Svelte 5 runes", label: "$state, $derived, $props" },
      { at: [540, 890], to: [1120, 830], value: "Static build", label: "Any host can serve it" },
      { at: [1230, 890], to: [1330, 760], value: "SvelteKit 3", label: "One folder per page" },
    ],
  },
  {
    id: "html", name: "Midone HTML", logo: "vanilla", pill: "Plain HTML + JavaScript", shot: "theme-icewall-side-light", phone: "icewall-light",
    // Turned away to the right, seen from above: the deck runs out towards the lower left.
    laptop: { left: 840, top: 150, width: 760, turn: "rotateX(28deg) rotateY(24deg)" },
    phoneAt: { left: 760, top: 520, width: 200, turn: "rotateX(14deg) rotateY(24deg) rotateZ(-4deg)" },
    callouts: [
      { at: [1250, 46], to: [1180, 250], value: "No framework", label: "Just HTML and JavaScript" },
      { at: [1270, 880], to: [1200, 800], value: "Any backend", label: "Django, Rails, Go or PHP" },
      { at: [540, 890], to: [790, 800], value: "Vite 8", label: "Dev server and build" },
    ],
  },
  {
    id: "laravel", name: "Midone Laravel", logo: "laravel", pill: "Laravel 13 + Blade", shot: "theme-tinker-side-dark", phone: "tinker-dark",
    // Facing us, seen from a little above, the phone standing at its right.
    laptop: { left: 800, top: 200, width: 780, turn: "rotateX(24deg)" },
    phoneAt: { left: 1370, top: 420, width: 210, turn: "rotateX(8deg) rotateZ(5deg)" },
    callouts: [
      { at: [1000, 50], to: [1060, 300], value: "Blade", label: "Views, routes and controllers" },
      { at: [540, 890], to: [820, 860], value: "No database", label: "Demo data to start with" },
      { at: [1220, 895], to: [1300, 850], value: "artisan serve", label: "Running in a minute" },
    ],
  },
];
const themeforest = (at) => ({ ...at, left: at.left + 170, top: at.top - 70 });

const tile = (id, size) => {
  const l = STACK_LOGOS[id];
  return `<span class="tile" style="width:${size}px;height:${size}px"><svg viewBox="0 0 24 24" style="width:${size * 0.56}px;height:${size * 0.56}px" fill="${l.hex}"><path d="${l.path}"/></svg></span>`;
};
const check = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="currentColor"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#1e3a8a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// The deck seen from above: its outline, the keys and the trackpad, in a 1000 x 660 box.
function deck() {
  const keys = [];
  const cols = 14, rows = 6, x0 = 92, y0 = 70, w = 816, h = 290, gap = 9;
  const kw = (w - gap * (cols - 1)) / cols, kh = (h - gap * (rows - 1)) / rows;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      if (r === rows - 1 && c > 4 && c < 9) {
        if (c === 5) keys.push(`<rect x="${x0 + c * (kw + gap)}" y="${y0 + r * (kh + gap)}" width="${kw * 4 + gap * 3}" height="${kh}" rx="5"/>`);
        continue;
      }
      const short = r === 0 ? kh * 0.55 : kh;
      keys.push(`<rect x="${x0 + c * (kw + gap)}" y="${y0 + r * (kh + gap) + (kh - short)}" width="${kw}" height="${short}" rx="5"/>`);
    }
  return `<svg class="deck-art" viewBox="0 0 1000 660" preserveAspectRatio="none">
    <rect x="1.5" y="1.5" width="997" height="657" rx="34" fill="var(--fill)" stroke="var(--line)" stroke-width="3"/>
    <g fill="none" stroke="var(--line)" stroke-width="2" opacity=".75">${keys.join("")}</g>
    <rect x="330" y="400" width="340" height="215" rx="16" fill="none" stroke="var(--line)" stroke-width="2.5" opacity=".85"/>
    <path d="M420 1.5 v6 a8 8 0 0 0 8 8 h144 a8 8 0 0 0 8 -8 v-6" fill="none" stroke="var(--line)" stroke-width="2.5"/>
  </svg>`;
}

function html(c, kind) {
  const tf = kind === "themeforest";
  const W = tf ? 1770 : 1600;
  const H = tf ? 900 : 1000;
  const L = tf ? themeforest(c.laptop) : c.laptop;
  const P = tf ? themeforest(c.phoneAt) : c.phoneAt;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  html, body { width: ${W}px; height: ${H}px; overflow: hidden; }
  body {
    position: relative; color: #fff; -webkit-font-smoothing: antialiased;
    font-family: system-ui, -apple-system, "SF Pro Display", Inter, sans-serif;
    --line: rgb(255 255 255 / .9); --fill: #1d3a8f;
    background:
      radial-gradient(60% 70% at 85% 18%, rgb(96 125 235 / .55), transparent 70%),
      radial-gradient(50% 60% at 8% 100%, rgb(59 91 219 / .35), transparent 70%),
      linear-gradient(160deg, #22409a 0%, #1e3a8a 45%, #152c6e 100%);
  }
  .grain { position: absolute; inset: 0; background: url(${url("site/public/frame/noise.png")}); opacity: .45; mix-blend-mode: overlay; z-index: 20; pointer-events: none; }
  .streaks { position: absolute; inset: -10%; background: url(${url("site/public/frame/accent.svg")}) center/cover; opacity: .35; filter: blur(40px); }
  .copy { position: absolute; left: ${tf ? 96 : 88}px; top: ${tf ? 92 : 84}px; z-index: 10; }
  .brand { height: ${tf ? 58 : 52}px; display: block; }
  h1 { margin-top: ${tf ? 70 : 72}px; white-space: nowrap; font-size: ${tf ? 94 : 88}px; line-height: 1.02; font-weight: 650; letter-spacing: -0.035em; }
  h1 span { display: block; color: rgb(255 255 255 / .62); }
  ul { list-style: none; padding: 0; margin-top: 44px; display: ${tf ? "none" : "grid"}; gap: 18px; }
  li { display: flex; align-items: center; gap: 16px; font-size: 27px; color: rgb(255 255 255 / .88); }
  li svg { width: 28px; height: 28px; color: #fff; flex: none; }
  .pill { margin-top: ${tf ? 56 : 48}px; display: inline-flex; align-items: center; gap: 16px; padding: 10px 26px 10px 10px; border-radius: 999px;
    background: rgb(255 255 255 / .1); border: 1.5px solid rgb(255 255 255 / .22); font-size: ${tf ? 32 : 25}px; font-weight: 500; }
  /* The callouts: a spec on a chip, a dashed line to what it is about, a small square there. */
  .callout { position: absolute; z-index: 6; padding: 12px 18px; border-radius: 16px; border: 1.5px solid rgb(255 255 255 / .32); background: rgb(23 45 112 / .72);
    backdrop-filter: blur(10px); box-shadow: 0 20px 40px -20px rgb(6 12 40 / .6); white-space: nowrap; }
  .callout b { display: block; font-size: 28px; font-weight: 650; letter-spacing: -0.015em; }
  .callout span { display: block; margin-top: 3px; font-size: 19px; color: rgb(255 255 255 / .7); }
  .leaders { position: absolute; inset: 0; z-index: 5; pointer-events: none; }
  .tile { display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; background: #fff; }

  /* The laptop: a lid standing on a deck, both outlines, turned as one in 3D. */
  .scene { position: absolute; inset: 0; perspective: 2600px; perspective-origin: 70% 40%; }
  .laptop { position: absolute; left: ${L.left}px; top: ${L.top}px; width: ${L.width}px; transform-style: preserve-3d; transform: ${L.turn}; }
  .lid { position: relative; border: 3px solid var(--line); border-radius: 30px 30px 10px 10px; padding: 18px 18px 30px; background: var(--fill);
    transform-origin: 50% 100%; transform: rotateX(8deg); }
  .lid::before { content: ""; position: absolute; top: 6px; left: 50%; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; border: 2px solid var(--line); opacity: .8; }
  .lid img { display: block; width: 100%; border-radius: 8px; border: 2px solid var(--line); }
  .deck { position: absolute; left: -4%; width: 108%; top: 100%; aspect-ratio: 1000 / 660; transform-origin: 50% 0; transform: rotateX(-90deg); transform-style: preserve-3d; }
  .deck-art { display: block; width: 100%; height: 100%; }
  .edge { position: absolute; left: 0; right: 0; bottom: 0; height: 22px; border: 3px solid var(--line); border-radius: 0 0 26px 26px; border-top: 0; background: var(--fill);
    transform-origin: 50% 100%; transform: rotateX(90deg); }

  .phone { position: absolute; left: ${P.left}px; top: ${P.top}px; width: ${P.width}px; padding: 11px; border-radius: 48px; border: 3px solid var(--line); background: var(--fill);
    transform: ${P.turn}; box-shadow: 0 40px 80px -30px rgb(6 12 40 / .7); z-index: 2; }
  .phone img { display: block; width: 100%; border-radius: 38px; border: 2px solid var(--line); }
  .phone::before { content: ""; position: absolute; top: 21px; left: 50%; width: 76px; height: 22px; margin-left: -38px; border-radius: 20px; background: var(--fill); border: 2.5px solid var(--line); z-index: 1; }
  </style></head><body>
  <div class="streaks"></div>
  <div class="scene">
    <div class="laptop">
      <div class="lid"><img src="${url(`site/assets/shots/${c.shot}.webp`)}"></div>
      <div class="deck">${deck()}<div class="edge"></div></div>
    </div>
    <div class="phone"><img src="${url(`marketing/banners/phones/${c.phone}.png`)}"></div>
  </div>
  <div class="copy">
    <img class="brand" src="${LOGO}">
    <h1>${c.name}<span>Admin Dashboard</span></h1>
    <ul>${POINTS.map((p) => `<li>${check}${p}</li>`).join("")}</ul>
    <div class="pill">${tile(c.logo, tf ? 58 : 46)}${c.pill}</div>
  </div>
  ${tf ? "" : (c.callouts ?? []).map((k, i) => `<div class="callout" data-to="${k.to.join(",")}" style="left:${k.at[0]}px;top:${k.at[1]}px"><b>${k.value}</b><span>${k.label}</span></div>`).join("")}
  <svg class="leaders" width="${W}" height="${H}"></svg>
  <div class="grain"></div>
  <script>
    // Each callout's line runs from the middle of its nearest side to the point it is about.
    const svg = document.querySelector(".leaders");
    for (const el of document.querySelectorAll(".callout")) {
      const [x, y] = el.dataset.to.split(",").map(Number);
      const r = el.getBoundingClientRect();
      const sides = [[r.left, r.top + r.height / 2], [r.right, r.top + r.height / 2], [r.left + r.width / 2, r.top], [r.left + r.width / 2, r.bottom]];
      const [fx, fy] = sides.sort((a, b) => Math.hypot(a[0] - x, a[1] - y) - Math.hypot(b[0] - x, b[1] - y))[0];
      svg.insertAdjacentHTML("beforeend", '<line x1="' + fx + '" y1="' + fy + '" x2="' + x + '" y2="' + y + '" stroke="rgb(255 255 255 / .55)" stroke-width="1.5" stroke-dasharray="6 5"/>' +
        '<rect x="' + (x - 5) + '" y="' + (y - 5) + '" width="10" height="10" fill="#1e3a8a" stroke="rgb(255 255 255 / .85)" stroke-width="1.5"/>');
    }
  </script>
  </body></html>`;
}

const only = process.argv[2];
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
for (const c of COVERS.filter((x) => !only || x.id === only)) {
  for (const kind of ["cover", "themeforest"]) {
    const tf = kind === "themeforest";
    const page = await browser.newPage({ viewport: tf ? { width: 1770, height: 900 } : { width: 1600, height: 1000 }, deviceScaleFactor: tf ? 1 : 2 });
    const file = join(OUT, `.${c.id}-${kind}.html`);
    writeFileSync(file, html(c, kind));
    await page.goto(pathToFileURL(file).href, { waitUntil: "load" });
    await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
    const png = await page.screenshot();
    if (tf) {
      await sharp(png).resize(590, 300).jpeg({ quality: 90, mozjpeg: true }).toFile(join(OUT, `${c.id}-themeforest-590x300.jpg`));
    } else {
      writeFileSync(join(OUT, `${c.id}-cover.png`), png);
      await sharp(png).resize(1600, 1000).jpeg({ quality: 88, mozjpeg: true }).toFile(join(OUT, `${c.id}-cover.jpg`));
    }
    console.log(c.id, kind);
    await page.close();
  }
}
await browser.close();
