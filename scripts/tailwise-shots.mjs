// Tailwise's screenshots for the store (site/assets/shots/tailwise-*.webp, 1440 x 900 at 2x, as
// the Midone, Kez and Rocketman ones) and its covers' phones (marketing/banners/phones/tailwise-*.png,
// 390 x 844 at 3x), taken from its Vue demo (TAILWISE=https://demo.midone-ui.com/tailwise/vue by
// default; the four editions are the same screens, page for page).
//
//   node scripts/tailwise-shots.mjs
import { chromium } from "playwright";
import sharp from "sharp";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(import.meta.url), "../..");
const TAILWISE = (process.env.TAILWISE ?? "https://demo.midone-ui.com/tailwise/vue").replace(/\/$/, "");

/** [name, path, theme, dark, scheme]: a theme with the menu on the left and one across the top, each light and dark. */
const DESKTOP = [
  ["tailwise-echo-light", "/", "echo", false, "default"],
  ["tailwise-razor-dark", "/crm", "razor", true, "default"],
  ["tailwise-hurricane-light", "/transactions", "hurricane", false, "theme-3"],
  ["tailwise-havoc-dark", "/calendar", "havoc", true, "theme-5"],
  ["tailwise-chat-light", "/chat", "raze", false, "theme-1"],
  ["tailwise-product-dark", "/products/grid", "echo", true, "default"],
];
const PHONE = [
  ["tailwise-echo-light", "/", "echo", false, "default"],
  ["tailwise-razor-dark", "/crm", "razor", true, "default"],
  ["tailwise-hurricane-light", "/transactions", "hurricane", false, "theme-3"],
  ["tailwise-havoc-dark", "/hotel", "havoc", true, "theme-5"],
];

const browser = await chromium.launch();
async function take(name, path, theme, dark, scheme, phone) {
  const context = await browser.newContext(
    phone
      ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }
      : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 },
  );
  await context.addInitScript(([theme, dark, scheme]) => {
    localStorage.setItem("tailwise-theme", theme);
    localStorage.setItem("tailwise-dark", dark ? "1" : "0");
    localStorage.setItem("tailwise-scheme", scheme);
    localStorage.setItem("tailwise-compact", "0");
  }, [theme, dark, scheme]);
  const page = await context.newPage();
  await page.goto(`${TAILWISE}${path}`, { waitUntil: "networkidle" });
  // The round theme button is the demo's: the store shows the template.
  await page.addStyleTag({ content: '[aria-label="Customize the theme"] { display: none !important; }' });
  await page.waitForTimeout(1500);
  const png = await page.screenshot();
  if (phone) await sharp(png).png().toFile(join(ROOT, "marketing/banners/phones", `${name}.png`));
  else await sharp(png).webp({ quality: 88 }).toFile(join(ROOT, "site/assets/shots", `${name}.webp`));
  console.log(phone ? "phone" : "desktop", name);
  await context.close();
}
for (const [name, path, theme, dark, scheme] of DESKTOP) await take(name, path, theme, dark, scheme, false);
for (const [name, path, theme, dark, scheme] of PHONE) await take(name, path, theme, dark, scheme, true);
await browser.close();
