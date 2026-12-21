// The README's pictures: the site itself, in dark and in light (GitHub shows the one that
// matches the reader's theme). With the site running (npm run site):
//
//   node marketing/readme/shots.mjs
//
// Writes .github/readme/<name>-<dark|light>.webp, 1600 x 1000 at 2x, scaled to 1600 wide.
import { chromium } from "playwright";
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const BASE = process.env.SITE_URL ?? "http://localhost:4330";
const OUT = fileURLToPath(new URL("../../.github/readme/", import.meta.url));
// [name, page, how far down to scroll before the picture]
const SHOTS = [
  ["home", "/", 0],
  ["components", "/components/", 0],
  ["blocks", "/blocks/", 0],
  ["mockups", "/mockups/", 0],
  ["template", "/templates/vue/", 0],
];
const b = await chromium.launch();
for (const theme of ["dark", "light"]) {
  // Still: the ribbon stands, the carousel stays on its first slide.
  const ctx = await b.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2, reducedMotion: "reduce" });
  await ctx.addInitScript((t) => localStorage.setItem("midone-theme", t), theme);
  const page = await ctx.newPage();
  for (const [name, path, y] of SHOTS) {
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    if (y) await page.evaluate((y) => scrollTo(0, y), y);
    await page.waitForTimeout(900);
    const png = await page.screenshot();
    await sharp(png).resize(1600).webp({ quality: 86, effort: 5 }).toFile(`${OUT}${name}-${theme}.webp`);
    console.log("ok", name, theme);
  }
  await ctx.close();
}
await b.close();
