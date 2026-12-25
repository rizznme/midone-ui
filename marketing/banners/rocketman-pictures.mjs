// The screens Rocketman's feature banners show (rocketman-features.mjs), taken from its Vue
// demo (ROCKETMAN=https://demo.midone-ui.com/rocketman/vue by default; the four editions are
// the same screens, page for page). Made again by this script, so not kept in git:
//
//   node marketing/banners/rocketman-pictures.mjs
//
// Writes marketing/banners/out/rocketman-pictures/:
//   desk-<theme>-<mode>.webp      the dashboard, 1440 x 900 at 2x, both themes, light and dark
//   wide-<theme>-<mode>.webp      the dashboard with the full menu (labels), 1440 x 900 at 2x
//   tablet-<theme>.png            the dashboard at 820 x 1180, 2x, light
//   phone-<theme>-<n>.png         two pages at 390 x 844, 3x, light
//   wall-<n>.webp                 16 pages, both themes, light and dark mixed, 1440 x 900 at 1x
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { chromium } from "playwright";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = join(HERE, "out/rocketman-pictures");
const ROCKETMAN = (process.env.ROCKETMAN ?? "https://demo.midone-ui.com/rocketman/vue").replace(/\/$/, "");

/** [file, path, theme, dark, viewport, scale, compact]. */
const SHOTS = [];
for (const theme of ["lucent", "waveform"]) for (const dark of [false, true]) {
  SHOTS.push([`desk-${theme}-${dark ? "dark" : "light"}.webp`, "/", theme, dark, [1440, 900], 2, true]);
  SHOTS.push([`wide-${theme}-${dark ? "dark" : "light"}.webp`, "/", theme, dark, [1440, 900], 2, false]);
}
for (const theme of ["lucent", "waveform"]) {
  SHOTS.push([`tablet-${theme}.png`, "/", theme, false, [820, 1180], 2, true]);
  SHOTS.push([`phone-${theme}-1.png`, "/", theme, false, [390, 844], 3, true]);
  SHOTS.push([`phone-${theme}-2.png`, "/orders", theme, false, [390, 844], 3, true]);
}
const WALL = [
  "/orders", "/calendar", "/chat", "/products", "/inbox", "/dashboards/overview-2", "/files", "/invoice",
  "/products/detail", "/crud", "/profile", "/orders/detail", "/timeline", "/pricing", "/wizards/layout-1", "/inbox/detail",
];
WALL.forEach((path, i) => SHOTS.push([`wall-${i + 1}.webp`, path, i % 2 ? "waveform" : "lucent", i % 3 === 1, [1440, 900], 1, true]));

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
for (const [file, path, theme, dark, [width, height], scale, compact] of SHOTS) {
  const phone = width < 500;
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, isMobile: phone, hasTouch: phone });
  await context.addInitScript(([theme, dark, compact]) => {
    localStorage.setItem("rocketman-skin", theme);
    localStorage.setItem("rocketman-dark", dark ? "1" : "0");
    localStorage.setItem("rocketman-compact", compact ? "1" : "0");
  }, [theme, dark, compact]);
  const page = await context.newPage();
  await page.goto(`${ROCKETMAN}${path}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const png = await page.screenshot();
  if (file.endsWith(".png")) await sharp(png).png().toFile(join(OUT, file));
  else await sharp(png).webp({ quality: 88 }).toFile(join(OUT, file));
  console.log(file);
  await context.close();
}
await browser.close();
