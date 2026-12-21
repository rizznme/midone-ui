// Photographs every mockup stage and template cover (site/pages/shot, on the dev server) into
// site/assets/mockup-shots/<slug>.webp, at 2x. Why pictures: see site/mockups/shots.ts. Run it
// again after changing a mockup, with the dev server going (npm run site):
//
//   node scripts/mockup-shots.mjs            every one
//   node scripts/mockup-shots.mjs laptop-0   only these
import { chromium } from "playwright";
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const BASE = process.env.SITE_URL ?? "http://localhost:4330";
const OUT = fileURLToPath(new URL("../site/assets/mockup-shots/", import.meta.url));
mkdirSync(OUT, { recursive: true });

let slugs = process.argv.slice(2);
if (!slugs.length) slugs = await (await fetch(`${BASE}/shot/slugs.json`)).json();
const b = await chromium.launch();
// Wide and tall enough that a turned device plus the room around it never meets the window edge.
const page = await b.newPage({ viewport: { width: 3400, height: 3000 }, deviceScaleFactor: 2 });
for (const slug of slugs) {
  // The dev server may reload as the pictures land in site/assets: try a page again.
  let res = null;
  for (let tries = 0; tries < 4 && !res?.ok(); tries++) res = await page.goto(`${BASE}/shot/${slug}/`, { waitUntil: "networkidle" }).catch(() => null);
  if (!res?.ok()) throw new Error(`${slug}: ${res?.status() ?? "no answer"}`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const png = await page.locator("[data-shot]").screenshot({ omitBackground: true });
  await sharp(png).trim({ threshold: 0 }).webp({ quality: 88, alphaQuality: 90, effort: 5 }).toFile(`${OUT}${slug}.webp`);
  console.log("ok", slug);
}
await b.close();
