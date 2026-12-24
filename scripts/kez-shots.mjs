// Kez's screenshots for the store (site/assets/shots/kez-*.webp, 1440 x 900 at 2x, as the Midone
// ones) and its covers' phones (marketing/banners/phones/kez-*.png, 390 x 844 at 3x), taken from a
// running Kez (KEZ=http://localhost:5212 by default: `npx vite preview` of a Kez build).
//
//   node scripts/kez-shots.mjs
import { chromium } from "playwright";
import sharp from "sharp";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(import.meta.url), "../..");
const KEZ = process.env.KEZ ?? "http://localhost:5212";

/** [name, path, look]: a look is Kez's own (light, dark, cosmic). */
const DESKTOP = [
  ["kez-billing-light", "/billing", "light"],
  ["kez-billing-dark", "/billing/customers", "dark"],
  ["kez-workforce-light", "/workforce/schedule", "light"],
  ["kez-workforce-cosmic", "/workforce", "cosmic"],
  ["kez-energy-light", "/energy", "light"],
  ["kez-energy-dark", "/energy/planning", "dark"],
  ["kez-resources-light", "/resources", "light"],
  ["kez-resources-cosmic", "/resources/schedule", "cosmic"],
];
const PHONE = [
  ["kez-billing-light", "/billing", "light"],
  ["kez-workforce-cosmic", "/workforce", "cosmic"],
  ["kez-energy-dark", "/energy", "dark"],
  ["kez-resources-light", "/resources", "light"],
  ["kez-billing-dark", "/billing", "dark"],
];

const browser = await chromium.launch();
async function take(name, path, look, phone) {
  const context = await browser.newContext(
    phone
      ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }
      : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 },
  );
  await context.addInitScript((look) => {
    localStorage.setItem("kez-theme", look);
    for (const app of ["billing", "workforce", "energy", "resources"]) localStorage.setItem(`kez.tour.${app}`, "1");
  }, look);
  const page = await context.newPage();
  await page.goto(`${KEZ}${path}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const png = await page.screenshot();
  if (phone) await sharp(png).png().toFile(join(ROOT, "marketing/banners/phones", `${name}.png`));
  else await sharp(png).webp({ quality: 88 }).toFile(join(ROOT, "site/assets/shots", `${name}.webp`));
  console.log(phone ? "phone" : "desktop", name);
  await context.close();
}
for (const [name, path, look] of DESKTOP) await take(name, path, look, false);
for (const [name, path, look] of PHONE) await take(name, path, look, true);
await browser.close();
