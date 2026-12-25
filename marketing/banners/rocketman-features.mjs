// Rocketman's feature banners, for its two ThemeForest items' descriptions (served from
// midone-ui.com/marketing/<id>/, as Midone's): the Midone set's approved style and layouts
// (features.mjs, the template-banners skill), one banner per thing to know, with Rocketman's
// screens (rocketman-pictures.mjs), facts and AGENTS.md.
//
//   node marketing/banners/rocketman-pictures.mjs                the screens, first
//   node marketing/banners/rocketman-features.mjs                every banner of both items
//   node marketing/banners/rocketman-features.mjs rocketman      one item's
//   node marketing/banners/rocketman-features.mjs rocketman zoom one banner
//
// Writes marketing/banners/out/features/<id>-<banner>.png (3200 x 2000) and the description's
// copy, site/public/marketing/<id>/<NN>-<banner>.webp (1600 x 1000, rounded corners).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";
import { chromium } from "playwright";
import { STACK_LOGOS } from "../../site/lib/stack-logos.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "../..");
const PROJECTS = join(ROOT, "..");
const OUT = join(HERE, "out/features");
const url = (p) => pathToFileURL(join(ROOT, p)).href;
const LOGO = pathToFileURL(join(PROJECTS, "rocketman-html/public/images/logo.svg")).href;
const pic = (name) => url(`marketing/banners/out/rocketman-pictures/${name}`);

// The two items. theme: the look their pictures show; agents: whose AGENTS.md the AI banner reads.
const ITEMS = [
  { id: "rocketman-html", name: "Rocketman HTML", stack: "HTML", logos: ["vanilla"], theme: "lucent", agents: "rocketman-html" },
  { id: "rocketman", name: "Rocketman", stack: "Vue, React, HTML and Laravel", logos: ["vue", "react", "vanilla", "laravel"], theme: "waveform", agents: "rocketman-vue" },
];

/** The 18 colour schemes (Customize), each its two colours, as rocketman-html/src/style.css has them. */
const SCHEMES = (() => {
  const palette = readFileSync(join(ROOT, "node_modules/tailwindcss/theme.css"), "utf8");
  const resolve = (v) => v.replace(/var\((--color-[a-z]+-\d+)\)/, (_, n) => palette.match(new RegExp(`${n}: ([^;]+);`))[1]);
  const css = readFileSync(join(PROJECTS, "rocketman-html/src/style.css"), "utf8");
  const one = css.match(/--color-theme-1: (#[0-9a-f]+);\s*--color-theme-2: (#[0-9a-f]+);/);
  const rows = [...css.matchAll(/\[data-theme="(\d+)"\] \{ --color-theme-1: ([^;]+); --color-theme-2: ([^;]+); \}/g)];
  return [[one[1], one[2]], ...rows.map((r) => [resolve(r[2]), resolve(r[3])])];
})();
if (SCHEMES.length !== 18) throw new Error(`expected 18 colour schemes, read ${SCHEMES.length}`);

// Line icons (Lucide, ISC).
const ICONS = {
  pages: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  themes: '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',
  modes: '<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/>',
  menus: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',
  colours: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
  ai: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',
  search: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
  folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  editions: '<path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;


/** A few lines of the item's AGENTS.md: its title, where pages live, and its first rules. */
function agentsExcerpt(t) {
  const text = readFileSync(join(PROJECTS, `${t.agents}/AGENTS.md`), "utf8").split("\n");
  const cut = (line, n) => (line.length > n ? line.slice(0, line.lastIndexOf(" ", n)) + " ..." : line);
  const section = (title) => text.slice(text.indexOf(title) + 1);
  const bullets = (lines) => lines.filter((l) => l.startsWith("- "));
  const where = bullets(section("## Where things are"))[0];
  const rules = bullets(section("## Rules"));
  return [text[0], "", "## Where things are", cut(where, 64), "", "## Rules", ...rules.slice(0, 3).map((r) => cut(r, 58))].join("\n");
}
const esc = (x) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const mode = (t, dark) => `${t.theme}-${dark ? "dark" : "light"}`;
const other = (t) => (t.theme === "lucent" ? "waveform" : "lucent");


/**
 * The page every banner is drawn on (features.mjs's frame), with Rocketman's logo and the
 * item's stack tiles in the number pill.
 */
const shell = (t, { tag, texture = true }, body, css = "") => `<!doctype html><html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1600px; height: 1000px; overflow: hidden; }
  body {
    position: relative; color: #fff; -webkit-font-smoothing: antialiased;
    font-family: system-ui, -apple-system, "SF Pro Display", Inter, sans-serif;
    --line: rgb(255 255 255 / .9); --soft: rgb(255 255 255 / .66); --accent: #a9c1ff;
    --card: rgb(255 255 255 / .055); --card-line: rgb(255 255 255 / .16);
    background:
      radial-gradient(60% 70% at 85% 12%, rgb(96 125 235 / .45), transparent 70%),
      radial-gradient(50% 60% at 10% 100%, rgb(59 91 219 / .3), transparent 70%),
      linear-gradient(160deg, #213f98 0%, #1c3784 45%, #142a6a 100%);
  }
  canvas.matrix { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; pointer-events: none; }
  .grain { position: absolute; inset: 0; background: url(${url("site/public/frame/noise.png")}); opacity: .4; mix-blend-mode: overlay; z-index: 20; pointer-events: none; }
  .brand { position: absolute; left: 72px; top: 62px; height: 40px; z-index: 6; }
  .num { position: absolute; right: 64px; top: 64px; z-index: 8; display: flex; align-items: center; gap: 14px; padding: 5px 5px 5px 18px; border-radius: 999px; background: rgb(22 44 110 / .6); backdrop-filter: blur(8px); font: 500 17px ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: .12em; text-transform: uppercase; color: var(--soft); }
  .num .tile { width: 32px; height: 32px; border-radius: 999px; background: #fff; display: inline-flex; align-items: center; justify-content: center; }
  .num .tile svg { width: 18px; height: 18px; }
  .num .tiles { display: inline-flex; }
  .num .tile + .tile { margin-left: -9px; box-shadow: 0 0 0 2.5px #1c3784; }
  .caps { font: 600 17px ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: .14em; text-transform: uppercase; color: var(--accent); }
  .h { font-size: 84px; font-weight: 650; letter-spacing: -0.04em; line-height: 1.02; }
  .h span { display: block; color: var(--soft); }
  .lead { font-size: 23px; line-height: 1.5; color: var(--soft); }
  .pill { display: inline-flex; align-items: center; gap: 12px; padding: 11px 22px; border-radius: 999px; border: 1.5px solid rgb(255 255 255 / .26); background: rgb(255 255 255 / .07); font-size: 20px; font-weight: 500; }
  .pill::before { content: ""; width: 9px; height: 9px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 12px var(--accent); }
  .card { position: absolute; border-radius: 24px; border: 1.5px solid var(--card-line); background: var(--card); overflow: hidden; }
  .card::before, .card::after { content: ""; position: absolute; top: 16px; width: 6px; height: 6px; z-index: 2; }
  .card::before { left: 16px; background: rgb(255 255 255 / .28); }
  .card::after { right: 16px; background: var(--accent); }
  .label { font-size: 19px; color: var(--soft); }
  .win { border: 2px solid var(--line); border-radius: 18px; padding: 0 10px 10px; background: rgb(255 255 255 / .06); box-shadow: 0 40px 80px -30px rgb(6 12 40 / .7); }
  .win .bar { height: 40px; display: flex; align-items: center; gap: 7px; padding: 0 4px; }
  .win .bar i { width: 10px; height: 10px; border-radius: 50%; border: 2px solid var(--line); }
  .win img { display: block; width: 100%; border-radius: 8px; border: 1.5px solid var(--line); }
  ${css}
  </style></head><body>
  ${texture ? '<canvas class="matrix" width="1600" height="1000"></canvas>' : ""}
  <img class="brand" src="${LOGO}">
  <div class="num">${tag}<span class="tiles">${t.logos.map((l) => `<span class="tile"><svg viewBox="0 0 24 24" fill="${STACK_LOGOS[l].hex}"><path d="${STACK_LOGOS[l].path}"/></svg></span>`).join("")}</span></div>
  ${body}
  <div class="grain"></div>
  <script>
    // The texture: squares on a grid, more of them towards the top, a few in the accent colour.
    const c = document.querySelector("canvas.matrix");
    if (c) {
      const g = c.getContext("2d");
      let seed = ${[...t.id].reduce((a, ch) => a + ch.charCodeAt(0), 0) * 7919};
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      const step = 26, size = 15, depth = 430;
      for (let y = 8; y < depth; y += step)
        for (let x = 8; x < 1600; x += step) {
          const fade = Math.pow(1 - y / depth, 1.6);
          if (rnd() > fade * 0.85) continue;
          const accent = rnd() < 0.05;
          g.fillStyle = accent ? "rgba(169,193,255," + (0.25 + rnd() * 0.3) * fade + ")" : "rgba(255,255,255," + (0.03 + rnd() * 0.11) * fade + ")";
          g.fillRect(x, y, size, size);
        }
    }
  </script>
  </body></html>`;

const BANNERS = {
  // 01 Highlights: the six things to know, as outline cards under the texture.
  highlights(t) {
    const cells = [
      ["pages", "25 pages", "Dashboards, orders, inbox and chat"],
      ["themes", "2 themes", "Lucent and Waveform"],
      ["modes", "Light and dark", "Every page, in both themes"],
      t.logos.length > 1 ? ["editions", "4 editions", "Vue, React, HTML and Laravel"] : ["menus", "Full or compact menu", "Labels, or icons only"],
      ["colours", "18 colour schemes", "Set once; the frame and accents follow"],
      ["ai", "Ready for AI tools", "AGENTS.md and MIDONE.md included"],
    ];
    const body = `
      <div class="title"><span class="caps">${t.name}</span><h1>Highlights</h1><p class="lead">Everything inside, in both themes.</p></div>
      ${cells.map(([ic, title, text], i) => `<div class="card cell" style="left:${150 + (i % 3) * 440}px;top:${400 + Math.floor(i / 3) * 270}px">
        <span class="ic">${icon(ic)}</span><b>${title}</b><span class="txt">${text}</span></div>`).join("")}`;
    return shell(t, { tag: "01 / Highlights" }, body, `
      .title { position: absolute; left: 0; right: 0; top: 120px; text-align: center; z-index: 4; }
      .title h1 { margin-top: 18px; font-size: 104px; font-weight: 650; letter-spacing: -0.04em; line-height: 1; }
      .title p { margin-top: 20px; }
      .cell { width: 420px; height: 250px; padding: 44px 36px 30px; display: flex; flex-direction: column; z-index: 4; }
      .ic { flex: none; width: 60px; height: 60px; border: 1.5px solid var(--card-line); border-radius: 16px; display: flex; align-items: center; justify-content: center; background: rgb(255 255 255 / .06); }
      .ic svg { width: 28px; height: 28px; }
      .cell b { margin-top: auto; font-size: 32px; font-weight: 600; letter-spacing: -0.02em; }
      .cell .txt { margin-top: 8px; font-size: 19px; color: var(--soft); }`);
  },

  // 02 Bento: the template in numbers and pieces, as tiles of different sizes.
  bento(t) {
    const body = `
      <div class="head"><h1 class="h">Every page.<span>One look.</span></h1><p class="lead">The Rocketman admin dashboard in ${t.stack}, in light and dark.</p></div>
      <div class="card big"><span class="dark">Pages</span><b>25</b><span class="dark">Every page in both themes, ready to rename and fill.</span></div>
      <div class="card crop"><img src="${pic(`desk-${mode(t, false)}.webp`)}"></div>
      <div class="card sm" style="left:90px"><span class="label">Colour schemes</span>
        <div class="swatches">${SCHEMES.map(([a, b]) => `<i style="background:linear-gradient(115deg, ${a} 50%, ${b} 50%)"></i>`).join("")}</div>
        <p><b>18</b> schemes, set in one place</p></div>
      <div class="card sm" style="left:572px"><span class="label">Themes</span>
        <div class="thumbs">${["lucent-light", "lucent-dark", "waveform-light", "waveform-dark"].map((n) => `<img src="${pic(`desk-${n}.webp`)}">`).join("")}</div>
        <p><b>2</b> themes, light and dark</p></div>
      <div class="card sm" style="left:1054px"><span class="label">Components</span>
        <div class="ui"><span class="field">${icon("search")} Search orders</span><div class="row"><span class="btn">Save</span><span class="btn ghost">Cancel</span><span class="switch"><i></i></span></div></div>
        <p><b>Midone UI</b> components you own</p></div>`;
    return shell(t, { tag: "02 / In numbers" }, body, `
      .head { position: absolute; left: 90px; right: 90px; top: 150px; display: flex; align-items: flex-end; justify-content: space-between; z-index: 4; }
      .head .lead { text-align: right; max-width: 540px; margin-bottom: 10px; text-wrap: balance; }
      .big { left: 90px; top: 395px; width: 470px; height: 300px; padding: 40px 36px 32px; display: flex; flex-direction: column; border: 0;
        background: linear-gradient(150deg, #e9efff 0%, #c4d3ff 100%); color: #1e3a8a; z-index: 4; }
      .big::after { background: #1e3a8a; } .big::before { background: rgb(30 58 138 / .3); }
      .big .dark { color: rgb(30 58 138 / .75); font-size: 19px; }
      .big b { font-size: 170px; font-weight: 650; letter-spacing: -0.06em; line-height: 1; margin-top: 4px; }
      .big span:last-child { margin-top: auto; }
      .crop { left: 572px; top: 395px; width: 938px; height: 300px; z-index: 4; }
      .crop img { position: absolute; left: -4px; top: -4px; width: 1500px; }
      .sm { top: 709px; width: 456px; height: 236px; padding: 40px 32px 26px; display: flex; flex-direction: column; z-index: 4; }
      .sm p { margin-top: auto; font-size: 19px; color: var(--soft); } .sm p b { font-size: 34px; color: #fff; font-weight: 600; margin-right: 6px; letter-spacing: -0.02em; }
      .swatches { margin-top: 16px; display: grid; grid-template-columns: repeat(9, 1fr); gap: 9px; }
      .swatches i { aspect-ratio: 1; border-radius: 8px; border: 1.5px solid rgb(255 255 255 / .55); }
      .thumbs { margin-top: 14px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
      .thumbs img { width: 100%; border-radius: 5px; border: 1.5px solid rgb(255 255 255 / .6); }
      .ui { margin-top: 14px; display: flex; flex-direction: column; gap: 10px; }
      .field { display: flex; align-items: center; gap: 10px; height: 40px; padding: 0 14px; border-radius: 10px; border: 1.5px solid rgb(255 255 255 / .3); background: rgb(255 255 255 / .06); font-size: 16px; color: var(--soft); }
      .field svg { width: 17px; height: 17px; }
      .row { display: flex; align-items: center; gap: 10px; }
      .btn { height: 36px; padding: 0 16px; display: inline-flex; align-items: center; border-radius: 10px; background: #fff; color: #1e3a8a; font-size: 15px; font-weight: 600; }
      .btn.ghost { background: transparent; color: #fff; border: 1.5px solid rgb(255 255 255 / .35); }
      .switch { margin-left: auto; width: 46px; height: 26px; border-radius: 999px; background: var(--accent); position: relative; }
      .switch i { position: absolute; right: 3px; top: 3px; width: 20px; height: 20px; border-radius: 50%; background: #fff; }`);
  },

  // 03 Zoom: the dashboard, and a lens on its first figure.
  zoom(t) {
    // The detail: Total sales in the General report, at this spot of the 1440 x 900 screen.
    const spot = t.theme === "lucent" ? { x: 266, y: 240 } : { x: 246, y: 234 }, Z = 1.45, lens = 330, lensX = 1270;
    const win = { left: 720, top: 500, width: 900 };
    const scale = (win.width - 24) / 1440;
    const dot = { x: win.left + 12 + spot.x * scale, y: win.top + 42 + spot.y * scale };
    const screen = pic(`desk-${mode(t, false)}.webp`);
    const body = `
      <div class="copy"><span class="caps">Dashboards</span><h1 class="h">Real numbers,<span>every state.</span></h1>
        <p class="lead">Figures, charts, tables and lists filled with believable data that agrees from page to page, so you see each page as it will look with yours.</p></div>
      <div class="win page" style="left:${win.left}px;top:${win.top}px;width:${win.width}px"><div class="bar"><i></i><i></i><i></i></div><img src="${screen}"></div>
      <div class="lens" style="width:${lens}px;height:${lens}px;left:${lensX - lens / 2}px"><img src="${screen}" style="width:${1440 * Z}px;left:${lens / 2 - spot.x * Z}px;top:${lens / 2 - spot.y * Z}px"></div>
      <span class="tagpill" style="left:${lensX}px">Sales figures</span>
      <svg class="leader" width="1600" height="1000"><path d="M ${lensX} 520 L ${dot.x} ${dot.y}" stroke="#1e3a8a" stroke-width="5" stroke-linecap="round" fill="none" opacity=".55"/><path d="M ${lensX} 520 L ${dot.x} ${dot.y}" stroke="#fff" stroke-width="2" stroke-dasharray="6 6" fill="none"/></svg>
      <span class="dot" style="left:${dot.x}px;top:${dot.y}px"></span>`;
    return shell(t, { tag: "03 / Details" }, body, `
      .copy { position: absolute; left: 90px; top: 190px; width: 560px; z-index: 4; }
      .copy .h { margin-top: 20px; font-size: 76px; }
      .copy .lead { margin-top: 24px; }
      .page { position: absolute; z-index: 3; }
      .lens { position: absolute; top: 140px; border-radius: 50%; overflow: hidden; z-index: 6;
        border: 3px solid var(--line); box-shadow: 0 0 0 10px rgb(255 255 255 / .08), 0 40px 80px -20px rgb(6 12 40 / .8); background: #fff; }
      .lens img { position: absolute; max-width: none; }
      .tagpill { position: absolute; top: 488px; transform: translateX(-50%); z-index: 7; padding: 10px 20px; border-radius: 999px; background: #fff; color: #1e3a8a; font-size: 19px; font-weight: 600; box-shadow: 0 16px 30px -10px rgb(6 12 40 / .6); }
      .leader { position: absolute; left: 0; top: 0; z-index: 5; }
      .dot { position: absolute; width: 22px; height: 22px; margin: -11px 0 0 -11px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 6px rgb(169 193 255 / .45); z-index: 6; }
      .dot::after { content: ""; position: absolute; inset: 6px; border-radius: 50%; background: #1e3a8a; }`);
  },

  // 04 Pages: a tilted wall of them, both themes, light and dark mixed.
  pages(t) {
    const wall = [[1, 5, 9, 13], [2, 6, 10, 14], [3, 7, 11, 15], [4, 8, 12, 16]];
    const body = `
      <div class="wallbox"><div class="wall">${wall.map((c, i) => `<div class="col" style="margin-top:${[90, 0, 170, 50][i]}px">${c.map((n) => `<img src="${pic(`wall-${n}.webp`)}">`).join("")}</div>`).join("")}</div></div>
      <div class="shade"></div>
      <div class="copy"><span class="caps">Pages</span><h1 class="h">25 pages,<span>ready to ship.</span></h1>
        <p class="lead">From two dashboards to products, orders, customers, an inbox, a chat and a calendar, each one in both themes.</p>
        <span class="pill">2 themes · light and dark · 18 schemes</span></div>`;
    return shell(t, { tag: "04 / Pages", texture: false }, body, `
      .copy { position: absolute; left: 90px; top: 290px; width: 600px; z-index: 5; }
      .copy .h { margin-top: 20px; }
      .copy .lead { margin-top: 26px; max-width: 520px; }
      .copy .pill { margin-top: 40px; }
      .wallbox { position: absolute; inset: 0; perspective: 2600px; }
      .wall { position: absolute; left: 560px; top: -80px; width: 1500px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 30px; transform: rotateX(50deg) rotateZ(-36deg); transform-origin: 30% 30%; }
      .col { display: flex; flex-direction: column; gap: 30px; }
      .wall img { display: block; width: 100%; border-radius: 10px; border: 2px solid var(--line); box-shadow: 0 30px 60px -20px rgb(6 12 40 / .6); }
      .shade { position: absolute; inset: 0; z-index: 4; background: linear-gradient(90deg, #1b3580 0%, rgb(27 53 128 / .92) 32%, rgb(27 53 128 / 0) 62%); }`);
  },

  // 05 Light and dark: one page, split down the middle.
  modes(t) {
    const body = `
      <h1 class="word left">Light</h1><h1 class="word right">Dark</h1>
      <p class="sub lead">Every page and both themes, in both. One switch, and the charts follow.</p>
      <div class="win shot"><div class="bar"><i></i><i></i><i></i></div>
        <div class="pic"><img src="${pic(`desk-${mode(t, false)}.webp`)}"><img class="dark" src="${pic(`desk-${mode(t, true)}.webp`)}"></div></div>
      <div class="split"></div>
      <div class="toggle"><span class="on">Light</span><span>Dark</span></div>`;
    return shell(t, { tag: "05 / Light and dark" }, body, `
      .word { position: absolute; top: 150px; font-size: 110px; font-weight: 650; letter-spacing: -0.045em; z-index: 4; }
      .left { right: 50%; margin-right: 64px; } .right { left: 50%; margin-left: 64px; }
      .sub { position: absolute; left: 0; right: 0; top: 285px; text-align: center; z-index: 4; }
      .shot { position: absolute; left: 210px; top: 365px; width: 1180px; z-index: 4; }
      .pic { position: relative; border-radius: 8px; overflow: hidden; border: 1.5px solid var(--line); }
      .pic img { display: block; width: 100%; border: 0; border-radius: 0; }
      .pic .dark { position: absolute; inset: 0; clip-path: inset(0 0 0 50%); }
      .split { position: absolute; left: 800px; top: 330px; bottom: 0; border-left: 2px dashed var(--line); z-index: 5; }
      .toggle { position: absolute; left: 800px; bottom: 60px; transform: translateX(-50%); z-index: 6; display: flex; padding: 5px; border-radius: 999px; background: #1e3a8a; border: 2px solid var(--line); font-size: 18px; font-weight: 500; box-shadow: 0 16px 30px -10px rgb(6 12 40 / .6); }
      .toggle span { padding: 7px 20px; border-radius: 999px; color: var(--soft); }
      .toggle .on { background: #fff; color: #1e3a8a; }`);
  },

  // 06 Responsive: a bento of screens, each in its own tile with its width.
  devices(t) {
    const body = `
      <div class="copy"><span class="caps">Responsive</span><h1 class="h">Every page,<span>every width.</span></h1>
        <p class="lead">Laid out for a wide screen, a tablet and a phone, with a menu that folds away when there is no room for it.</p>
        <span class="pill">Desktop · tablet · phone</span></div>
      <div class="card hero"><span class="chip">Desktop · 1440 px</span><div class="win w1"><div class="bar"><i></i><i></i><i></i></div><img src="${pic(`desk-${mode(t, false)}.webp`)}"></div></div>
      <div class="card t1"><span class="chip">Tablet · 820 px</span><div class="tablet"><img src="${pic(`tablet-${t.theme}.png`)}"></div></div>
      <div class="card t2"><span class="chip">Phone · 390 px</span><div class="phone p1"><img src="${pic(`phone-${t.theme}-1.png`)}"></div><div class="phone p2"><img src="${pic(`phone-${t.theme}-2.png`)}"></div></div>
      <div class="card t3"><span class="chip">Full menu</span><div class="win w3"><div class="bar"><i></i><i></i><i></i></div><img src="${pic(`wide-${mode(t, false)}.webp`)}"></div></div>`;
    return shell(t, { tag: "06 / Responsive" }, body, `
      .copy { position: absolute; left: 90px; top: 175px; width: 470px; z-index: 4; }
      .copy .h { margin-top: 20px; font-size: 72px; }
      .copy .lead { margin-top: 24px; }
      .copy .pill { margin-top: 34px; }
      .chip { position: absolute; left: 22px; top: 40px; z-index: 3; padding: 6px 14px; border-radius: 999px; background: rgb(255 255 255 / .1); border: 1.5px solid rgb(255 255 255 / .22); font-size: 15px; font-weight: 500; }
      .hero { left: 600px; top: 140px; width: 910px; height: 470px; z-index: 4; }
      .w1 { position: absolute; left: 70px; top: 96px; width: 900px; }
      .t1, .t2, .t3 { top: 626px; height: 314px; z-index: 4; }
      .t1 { left: 90px; width: 440px; } .t2 { left: 546px; width: 440px; } .t3 { left: 1002px; width: 508px; }
      .tablet { position: absolute; left: 150px; top: 96px; width: 270px; padding: 10px; border: 2px solid var(--line); border-radius: 26px; background: #1d3a8f; }
      .tablet img { display: block; width: 100%; border-radius: 14px; border: 1.5px solid var(--line); }
      .phone { position: absolute; width: 150px; padding: 7px; border: 2px solid var(--line); border-radius: 28px; background: #1d3a8f; }
      .phone img { display: block; width: 100%; border-radius: 21px; border: 1.5px solid var(--line); }
      .p1 { left: 110px; top: 96px; } .p2 { left: 270px; top: 140px; }
      .w3 { position: absolute; left: 60px; top: 96px; width: 560px; }`);
  },

  // 07 AI: the item's own AGENTS.md beside a request to an AI tool.
  ai(t) {
    const body = `
      <div class="copy"><span class="caps">AI-ready</span><h1 class="h">Ask your AI.<span>Get a page that fits.</span></h1>
        <p class="lead">AGENTS.md and MIDONE.md tell Claude Code, Cursor, Codex and Copilot where things live, which components to use and which colours to keep to.</p>
        <span class="pill">Claude Code · Cursor · Codex · Copilot</span></div>
      <div class="editor"><div class="ebar"><i></i><i></i><i></i><span>AGENTS.md</span></div><pre>${esc(agentsExcerpt(t))}</pre>
        <div class="ask"><span class="who">You</span><p>Add a Reports page under E-commerce: this year's sales by month as an area chart, and the ten best-selling products. Follow AGENTS.md.</p></div>
      </div>`;
    return shell(t, { tag: "07 / AI-ready" }, body, `
      .copy { position: absolute; left: 90px; top: 250px; width: 600px; z-index: 4; }
      .copy .h { margin-top: 20px; font-size: 66px; white-space: nowrap; }
      .copy .lead { margin-top: 24px; }
      .copy .pill { margin-top: 34px; }
      .editor { position: absolute; left: 740px; top: 200px; width: 780px; border: 2px solid var(--line); border-radius: 20px; background: #0f1a3d; padding: 0 30px 34px; z-index: 4; box-shadow: 0 40px 80px -30px rgb(6 12 40 / .7); }
      .ebar { height: 52px; display: flex; align-items: center; gap: 8px; }
      .ebar i { width: 12px; height: 12px; border-radius: 50%; border: 2px solid rgb(255 255 255 / .55); }
      .ebar span { margin-left: 14px; font: 500 17px ui-monospace, "SF Mono", Menlo, monospace; color: var(--soft); }
      pre { white-space: pre-wrap; font: 500 19px/1.7 ui-monospace, "SF Mono", Menlo, monospace; color: #dbe4ff; }
      .ask { position: absolute; left: -90px; top: calc(100% - 10px); width: 620px; padding: 20px 26px; border: 2px solid var(--line); border-radius: 22px 22px 22px 6px; background: #1d3a8f; box-shadow: 0 30px 60px -25px rgb(6 12 40 / .7); }
      .ask .who { font: 600 14px ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: .14em; text-transform: uppercase; color: var(--accent); }
      .ask p { margin-top: 8px; font-size: 21px; line-height: 1.45; }`);
  },
};

const [only, onlyBanner] = process.argv.slice(2);
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
for (const t of ITEMS.filter((x) => !only || x.id === only)) {
  const served = join(ROOT, `site/public/marketing/${t.id}`);
  mkdirSync(served, { recursive: true });
  for (const [i, [name, make]] of Object.entries(BANNERS).entries()) {
    if (onlyBanner && name !== onlyBanner) continue;
    const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
    const file = join(OUT, `.${t.id}-${name}.html`);
    writeFileSync(file, make(t));
    await page.goto(pathToFileURL(file).href, { waitUntil: "load" });
    await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
    const png = await page.screenshot();
    writeFileSync(join(OUT, `${t.id}-${name}.png`), png);
    // Rounded corners, transparent, as the Midone descriptions' banners (radius 38 at 1600).
    const mask = Buffer.from('<svg width="1600" height="1000"><rect width="1600" height="1000" rx="38" ry="38"/></svg>');
    await sharp(png).resize(1600, 1000).composite([{ input: mask, blend: "dest-in" }]).webp({ quality: 90, alphaQuality: 100 })
      .toFile(join(served, `${String(i + 1).padStart(2, "0")}-${name}.webp`));
    console.log(t.id, name);
    await page.close();
  }
}
await browser.close();
