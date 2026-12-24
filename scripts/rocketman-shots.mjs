// Rocketman's screenshots for the store (site/assets/shots/rocketman-*.webp, 1440 x 900 at 2x, as
// the Midone and Kez ones) and its covers' phones (marketing/banners/phones/rocketman-*.png,
// 390 x 844 at 3x), taken from its Vue demo (ROCKETMAN=https://demo.midone-ui.com/rocketman/vue
// by default; the four editions are the same screens, page for page).
//
//   node scripts/rocketman-shots.mjs
import { chromium } from "playwright";
import sharp from "sharp";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(import.meta.url), "../..");
const ROCKETMAN = (process.env.ROCKETMAN ?? "https://demo.midone-ui.com/rocketman/vue").replace(/\/$/, "");

/** [name, path, theme, dark]. */
const DESKTOP = [
  ["rocketman-lucent-light", "/", "lucent", false],
  ["rocketman-lucent-dark", "/dashboards/overview-2", "lucent", true],
  ["rocketman-waveform-light", "/orders", "waveform", false],
  ["rocketman-waveform-dark", "/calendar", "waveform", true],
  ["rocketman-chat-light", "/chat", "waveform", false],
  ["rocketman-product-dark", "/products/detail", "lucent", true],
];
const PHONE = [
  ["rocketman-lucent-light", "/", "lucent", false],
  ["rocketman-waveform-dark", "/orders", "waveform", true],
  ["rocketman-lucent-dark", "/dashboards/overview-2", "lucent", true],
  ["rocketman-waveform-light", "/products/detail", "waveform", false],
];

const browser = await chromium.launch();
async function take(name, path, theme, dark, phone) {
  const context = await browser.newContext(
    phone
      ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }
      : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 },
  );
  await context.addInitScript(([theme, dark]) => {
    localStorage.setItem("rocketman-skin", theme);
    localStorage.setItem("rocketman-dark", dark ? "1" : "0");
    localStorage.setItem("rocketman-compact", "1");
  }, [theme, dark]);
  const page = await context.newPage();
  await page.goto(`${ROCKETMAN}${path}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const png = await page.screenshot();
  if (phone) await sharp(png).png().toFile(join(ROOT, "marketing/banners/phones", `${name}.png`));
  else await sharp(png).webp({ quality: 88 }).toFile(join(ROOT, "site/assets/shots", `${name}.webp`));
  console.log(phone ? "phone" : "desktop", name);
  await context.close();
}
for (const [name, path, theme, dark] of DESKTOP) await take(name, path, theme, dark, false);
for (const [name, path, theme, dark] of PHONE) await take(name, path, theme, dark, true);
await browser.close();
