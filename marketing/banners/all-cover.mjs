// The all-templates cover (the store's share picture and Polar's): renders
// out/.all-cover.html, a fan of one browser window per template with the stack's logo.
// Its first generator is gone; to change it, edit that HTML, then:
//   node marketing/banners/all-cover.mjs
// Writes out/all-cover.png (3200 x 2000), out/all-cover.jpg (1600 x 1000) and the site's
// share card site/public/og/midone-templates.jpg (1200 x 630).
import { join } from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";

const OUT = join(process.cwd(), "marketing/banners/out");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
await page.goto(`file://${OUT}/.all-cover.html`, { waitUntil: "networkidle" });
await page.waitForTimeout(500);
const png = await page.screenshot();
await browser.close();
await sharp(png).toFile(join(OUT, "all-cover.png"));
await sharp(png).resize(1600, 1000).jpeg({ quality: 88, mozjpeg: true }).toFile(join(OUT, "all-cover.jpg"));
await sharp(png).resize(1200, 630, { fit: "cover", position: "top" }).jpeg({ quality: 86, mozjpeg: true }).toFile(join(process.cwd(), "site/public/og/midone-templates.jpg"));
console.log("all-cover");
