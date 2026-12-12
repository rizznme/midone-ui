// The template screenshots the store page shows, taken from the live demo so they are the
// real pages. Written to site/assets/shots/ as WebP at twice the size; Astro makes the
// smaller sizes and AVIF from them when it builds.
//
//   node scripts/shots.mjs            all of them
//   node scripts/shots.mjs pages      only the pages (or: themes)
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { chromium } from "playwright";

const DEMO = process.env.DEMO_URL ?? "https://demo.midone-ui.com/vue";
const OUT = join(process.cwd(), "site/assets/shots");
const only = process.argv[2];

/** Every theme in both layouts and both modes, on the Analytics dashboard. */
const THEMES = ["rubick", "icewall", "tinker", "enigma"].flatMap((theme) =>
  ["side", "top"].flatMap((layout) => ["light", "dark"].map((mode) => ({ name: `theme-${theme}-${layout}-${mode}`, path: "/", theme, layout, mode }))),
);

/** The pages the gallery shows, in the default look. */
const PAGES = [
  ["sales", "/dashboards/sales"],
  ["finance", "/dashboards/finance"],
  ["orders", "/orders"],
  ["order-detail", "/orders/detail"],
  ["products", "/products/grid"],
  ["pos", "/pos"],
  ["inbox", "/inbox"],
  ["chat", "/chat"],
  ["calendar", "/calendar"],
  ["files", "/files"],
  ["users", "/users/cards"],
  ["profile", "/profile"],
  ["wizard", "/wizard/steps"],
  ["invoice", "/invoice/detailed"],
  ["pricing", "/pricing/plans"],
  ["login", "/login"],
].map(([name, path]) => ({ name: `page-${name}`, path, theme: "rubick", layout: "side", mode: "light" }));

const shots = [...(only === "pages" ? [] : THEMES), ...(only === "themes" ? [] : PAGES)];
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
for (const s of shots) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
  await context.addInitScript(({ theme, layout, mode }) => {
    try {
      localStorage.setItem("midone-theme", theme);
      localStorage.setItem("midone-layout", layout);
      localStorage.setItem("midone-dark", mode === "dark" ? "1" : "0");
      localStorage.setItem("midone-compact", "0");
      localStorage.setItem("midone-color", "default");
    } catch {}
  }, s);
  const page = await context.newPage();
  await page.goto(`${DEMO}${s.path}`, { waitUntil: "networkidle" });
  // The demo's Customize pill is not part of the template's look.
  await page.addStyleTag({ content: "button:has(> .lucide-swatch-book), .fixed.end-5.bottom-5 { display: none !important; }" });
  await page.waitForTimeout(1800);
  const png = await page.screenshot({ type: "png" });
  await sharp(png).webp({ quality: 88 }).toFile(join(OUT, `${s.name}.webp`));
  console.log(s.name);
  await context.close();
}
await browser.close();
