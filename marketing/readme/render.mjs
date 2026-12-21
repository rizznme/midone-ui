// The pictures in the repository's README: what Midone UI is, its components, its four
// stacks and its CLI. Same look as the template banners (marketing/banners/features.mjs):
// Midone's blue, white outlines, a matrix of small squares, a light-blue accent. The
// components shown are real: their live demos on the site (marketing/readme/parts.mjs), and
// the usage lines come from registry/manifest.js.
//
//   node marketing/readme/parts.mjs     first, with the site running (npm run site)
//   node marketing/readme/render.mjs
//
// Writes .github/readme/<name>.webp, 1600 x 800 (drawn at twice that and scaled down).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";
import { chromium } from "playwright";
import { STACK_LOGOS } from "../../site/lib/stack-logos.ts";
import { components } from "../../registry/manifest.js";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "../..");
const OUT = join(ROOT, ".github/readme");
const url = (p) => pathToFileURL(join(ROOT, p)).href;
const part = (name) => url(`marketing/readme/parts/${name}-c.png`);
const LOGO = url("brand/midone-ui-logo-white.svg");
const esc = (x) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;");

const GROUPS = [
  ["Forms", ["Input", "Textarea", "Field", "Select", "Native Select", "Combobox", "Checkbox", "Radio Group", "Switch", "Slider", "Date Picker"]],
  ["Layout and data", ["Box", "Separator", "Tabs", "Accordion", "Table", "Avatar", "Badge", "Alert", "Progress", "Scroll Area", "Carousel", "File Icon", "Illustration"]],
  ["Overlays", ["Dialog", "Sheet", "Popover", "Tooltip", "Toast", "Command"]],
  ["Actions", ["Button", "Menu", "Pagination", "Breadcrumb"]],
  ["Charts and maps", ["Chart", "Map"]],
];
const STACKS = [["react", "React"], ["vue", "Vue"], ["svelte", "Svelte"], ["vanilla", "HTML"]];

const shell = (body, css = "") => `<!doctype html><html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1600px; height: 800px; overflow: hidden; }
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
  canvas { position: absolute; left: 0; top: 0; width: 1600px; height: 800px; pointer-events: none; }
  .grain { position: absolute; inset: 0; background: url(${url("site/public/frame/noise.png")}); opacity: .4; mix-blend-mode: overlay; z-index: 20; pointer-events: none; }
  .brand { position: absolute; left: 72px; top: 58px; height: 36px; z-index: 6; }
  .caps { font: 600 16px ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: .14em; text-transform: uppercase; color: var(--accent); }
  .h { font-size: 72px; font-weight: 650; letter-spacing: -0.04em; line-height: 1.03; }
  .h span { display: block; color: var(--soft); }
  .lead { font-size: 22px; line-height: 1.5; color: var(--soft); }
  .card { position: absolute; border-radius: 22px; border: 1.5px solid var(--card-line); background: var(--card); overflow: hidden; }
  .card::before, .card::after { content: ""; position: absolute; top: 15px; width: 6px; height: 6px; z-index: 2; }
  .card::before { left: 15px; background: rgb(255 255 255 / .28); }
  .card::after { right: 15px; background: var(--accent); }
  .cmd { display: inline-flex; align-items: center; gap: 14px; padding: 14px 22px; border-radius: 14px; border: 1.5px solid rgb(255 255 255 / .26); background: rgb(10 20 60 / .35); font: 500 20px ui-monospace, "SF Mono", Menlo, monospace; }
  .cmd b { color: var(--accent); font-weight: 500; }
  .tile { display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; background: #fff; }
  ${css}
  </style></head><body>
  <canvas width="1600" height="800"></canvas>
  <img class="brand" src="${LOGO}">
  ${body}
  <div class="grain"></div>
  <script>
    const g = document.querySelector("canvas").getContext("2d");
    let seed = 48271;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let y = 8; y < 360; y += 26)
      for (let x = 8; x < 1600; x += 26) {
        const fade = Math.pow(1 - y / 360, 1.6);
        if (rnd() > fade * 0.8) continue;
        const accent = rnd() < 0.05;
        g.fillStyle = accent ? "rgba(169,193,255," + (0.25 + rnd() * 0.3) * fade + ")" : "rgba(255,255,255," + (0.03 + rnd() * 0.1) * fade + ")";
        g.fillRect(x, y, 15, 15);
      }
  </script>
  </body></html>`;

const IMAGES = {
  // The opening: what it is, the command, and a cluster of real components.
  hero() {
    const cards = [
      ["button", 800, 96, 540], ["switch", 1360, 96, 168],
      ["chart", 800, 320, 300], ["date-picker", 1120, 320, 408], ["alert", 1120, 545, 408],
    ];
    return shell(`
      <div class="copy"><span class="caps">Free · MIT · 36 components</span>
        <h1 class="h">The Midone look,<span>as components you own.</span></h1>
        <p class="lead">For React, Vue, Svelte and plain HTML. Each component is a file in your project, with its Tailwind classes written out.</p>
        <span class="cmd"><b>$</b> npx midone-ui add button dialog</span></div>
      ${cards.map(([n, x, y, w]) => `<div class="part" style="left:${x}px;top:${y}px;width:${w}px"><img src="${part(n)}"></div>`).join("")}`, `
      .copy { position: absolute; left: 72px; top: 200px; width: 680px; z-index: 5; }
      .copy .h { margin-top: 20px; font-size: 62px; white-space: nowrap; }
      .copy .lead { margin-top: 22px; max-width: 600px; }
      .copy .cmd { margin-top: 34px; }
      .part { position: absolute; z-index: 4; padding: 6px; border-radius: 20px; border: 2px solid var(--line); background: rgb(255 255 255 / .08); box-shadow: 0 30px 60px -25px rgb(6 12 40 / .7); }
      .part img { display: block; width: 100%; border-radius: 14px; }`);
  },

  // Every component, by group.
  components() {
    const pos = [[72, 210, 560, 250], [652, 210, 876, 250], [72, 480, 560, 250], [652, 480, 420, 250], [1092, 480, 436, 250]];
    return shell(`
      <div class="head"><span class="caps">Components</span><h1 class="h">36 components, <span>one look.</span></h1></div>
      <p class="lead side">Built on Zag state machines, so each one behaves the same in all four stacks.</p>
      ${GROUPS.map(([g, names], i) => { const [x, y, w, h] = pos[i]; return `<div class="card grp" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">
        <div class="top"><span>${g}</span><b>${names.length}</b></div>
        <div class="chips">${names.map((n) => `<span>${n}</span>`).join("")}</div></div>`; }).join("")}`, `
      .head { position: absolute; left: 72px; top: 0; height: 200px; display: flex; flex-direction: column; justify-content: flex-end; z-index: 5; }
      .head .h { margin-top: 14px; font-size: 64px; } .head .h span { display: inline; }
      .side { position: absolute; right: 72px; top: 120px; width: 420px; text-align: right; z-index: 5; }
      .grp { padding: 38px 28px 24px; z-index: 4; }
      .top { display: flex; align-items: baseline; justify-content: space-between; }
      .top span { font-size: 22px; font-weight: 600; }
      .top b { font-size: 40px; font-weight: 600; letter-spacing: -0.03em; }
      .chips { margin-top: 18px; display: flex; flex-wrap: wrap; gap: 8px; }
      .chips span { padding: 6px 12px; border-radius: 999px; border: 1.5px solid rgb(255 255 255 / .22); background: rgb(255 255 255 / .06); font-size: 16px; }`);
  },

  // The same component in the four stacks: its usage line in each, and how it looks.
  stacks() {
    const code = (s) => (s === "vanilla" ? `<!-- copy a <button> from button.html -->\nbuttonClass({ variant: "danger",\n  look: "outline", size: "sm" })` : components.button.usage[s]);
    return shell(`
      <div class="head"><span class="caps">Four stacks</span><h1 class="h">One component.<span>Four stacks, same look.</span></h1></div>
      <div class="preview"><img src="${part("button")}"></div>
      ${STACKS.map(([id, name], i) => `<div class="card st" style="left:${72 + i * 368}px">
        <div class="top"><span class="tile" style="width:40px;height:40px"><svg viewBox="0 0 24 24" width="22" height="22" fill="${STACK_LOGOS[id].hex}"><path d="${STACK_LOGOS[id].path}"/></svg></span><span>${name}</span></div>
        <pre>${esc(code(id))}</pre></div>`).join("")}`, `
      .head { position: absolute; left: 72px; top: 150px; z-index: 5; width: 760px; }
      .head .h { margin-top: 16px; font-size: 64px; }
      .preview { position: absolute; left: 900px; top: 120px; width: 628px; padding: 6px; border-radius: 20px; border: 2px solid var(--line); background: rgb(255 255 255 / .08); z-index: 4; box-shadow: 0 30px 60px -25px rgb(6 12 40 / .7); }
      .preview img { display: block; width: 100%; border-radius: 14px; }
      .st { top: 470px; width: 352px; height: 270px; padding: 36px 24px 22px; z-index: 4; }
      .st .top { display: flex; align-items: center; gap: 12px; font-size: 22px; font-weight: 600; }
      .st pre { margin-top: 18px; white-space: pre-wrap; overflow-wrap: anywhere; word-break: normal; font: 500 14px/1.6 ui-monospace, "SF Mono", Menlo, monospace; color: #dbe4ff; padding: 14px 16px; border-radius: 12px; background: rgb(10 20 60 / .45); border: 1px solid rgb(255 255 255 / .1); }`);
  },

  // The CLI: the command and what it prints, then what an AI reads.
  cli() {
    const lines = [
      ["$", "npx midone-ui add button dialog select"],
      ["ok", "React: components go in src/components/ui, theme in src/midone.css"],
      ["ok", "MIDONE.md (how to use them, for you or your AI)"],
      ["ok", "3 components in src/components/ui"],
      ["", ""],
      ["", "Midone UI is ready. Read MIDONE.md before building any interface."],
    ];
    return shell(`
      <div class="copy"><span class="caps">CLI</span><h1 class="h">One command.<span>Files you own.</span></h1>
        <p class="lead">It finds out what the project is and asks nothing, so it works the same typed by you or run by an AI. MIDONE.md tells your AI how to use every component.</p></div>
      <div class="term"><div class="bar"><i></i><i></i><i></i><span>Terminal</span></div>
        <pre>${lines.map(([k, t]) => (k === "$" ? `<b class="p">$</b> ${esc(t)}` : k === "ok" ? `<b class="ok">ok</b> ${esc(t)}` : `<b class="w">${esc(t)}</b>`)).join("\n")}</pre></div>
      <div class="files"><span class="caps">Written to your project</span>
        <ul><li><code>src/components/ui/</code>the components, yours to change</li><li><code>src/midone.css</code>the colours, radius and font</li><li><code>midone.json</code>where things go</li><li><code>MIDONE.md</code>how to use them, for you or your AI</li></ul></div>`, `
      .copy { position: absolute; left: 72px; top: 170px; width: 560px; z-index: 5; }
      .copy .h { margin-top: 16px; font-size: 64px; }
      .copy .lead { margin-top: 22px; }
      .term { position: absolute; left: 700px; top: 120px; width: 828px; border: 2px solid var(--line); border-radius: 18px; background: #0f1a3d; padding: 0 28px 28px; z-index: 4; box-shadow: 0 40px 80px -30px rgb(6 12 40 / .7); }
      .bar { height: 48px; display: flex; align-items: center; gap: 8px; }
      .bar i { width: 12px; height: 12px; border-radius: 50%; border: 2px solid rgb(255 255 255 / .5); }
      .bar span { margin-left: 12px; font: 500 15px ui-monospace, "SF Mono", Menlo, monospace; color: var(--soft); }
      pre { white-space: pre-wrap; font: 500 17px/1.75 ui-monospace, "SF Mono", Menlo, monospace; color: #dbe4ff; }
      pre .p { color: var(--accent); } pre .ok { color: #6ee7b7; font-weight: 600; } pre .w { color: #fff; font-weight: 600; }
      .files { position: absolute; left: 700px; top: 478px; width: 828px; z-index: 4; padding: 26px 28px; border-radius: 18px; border: 1.5px solid var(--card-line); background: var(--card); }
      .files ul { list-style: none; padding: 0; margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px 28px; }
      .files li { font-size: 17px; color: var(--soft); display: flex; flex-direction: column; gap: 4px; }
      .files code { font: 600 17px ui-monospace, "SF Mono", Menlo, monospace; color: #fff; }`);
  },
};

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
// The README shows the site itself now (marketing/readme/shots.mjs); of these only the CLI
// and the four stacks are still used. Name another to make it anyway.
const USED = ["cli", "stacks"];
for (const [name, make] of Object.entries(IMAGES).filter(([n]) => (process.argv[2] ? n === process.argv[2] : USED.includes(n)))) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 800 }, deviceScaleFactor: 2 });
  const file = join(HERE, `.${name}.html`);
  writeFileSync(file, make());
  await page.goto(pathToFileURL(file).href, { waitUntil: "load" });
  await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
  await sharp(await page.screenshot()).resize(1600, 800).webp({ quality: 90 }).toFile(join(OUT, `${name}.webp`));
  console.log(name);
  await page.close();
}
await browser.close();
