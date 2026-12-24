// The site's share cards (1200 x 630), drawn on the site itself: everything on the page is hidden
// but the ribbon, then the card's words go on top, in the site's own font, with the numbers read
// off the page, and windows on the right showing the live demos.
//   site/public/og/midone-ui-v2.jpg         from the home page: the Midone dashboard
//   site/public/og/midone-templates-v2.jpg  from /templates/: the Kez and Midone dashboards
//   node marketing/banners/og-card.mjs            (from midone-ui.com)
//   SITE=http://localhost:4330 node marketing/banners/og-card.mjs
import { join } from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";
import { STACK_LOGOS } from "../../site/lib/stack-logos.ts";

const SITE = process.env.SITE ?? "https://midone-ui.com";
const DEMO = "https://demo.midone-ui.com";
const browser = await chromium.launch({ channel: "chrome" });

/** A demo page, light, without the demos' "Bought Midone on ThemeForest?" card, as a PNG data URL. */
async function demo(path, storage) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await ctx.route("**/embed/claim.js", (r) => r.abort());
  const p = await ctx.newPage();
  await p.goto(DEMO + path, { waitUntil: "networkidle" });
  await p.evaluate((s) => { for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v); }, storage);
  await p.reload({ waitUntil: "networkidle" });
  await p.waitForTimeout(1500);
  const png = await p.screenshot();
  await ctx.close();
  return `data:image/png;base64,${png.toString("base64")}`;
}

const MIDONE = await demo("/vue/", { "midone-theme": "rubick", "midone-color": "default", "midone-dark": "0" });
const KEZ = await demo("/billing", { "kez-theme": "light", "kez.tour.billing": "1" });

const mark = '<svg viewBox="26.52 36.92 202.96 182.16" fill="#fff" style="height:26px;width:auto"><path fill-rule="evenodd" d="M26.52 151.42L94.17 83.76L161.83 151.42L94.17 219.08Z M94.17 104.58L161.83 36.92L229.48 104.58L161.83 172.24Z"/></svg>';
const star = '<svg viewBox="0 0 24 24" width="17" height="17" fill="#facc15"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>';
const win = (src, css) => `<div style="position:absolute;${css};border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.16);box-shadow:0 30px 80px -20px rgba(0,0,0,.75),0 0 0 6px rgba(255,255,255,.04)"><img src="${src}" style="width:100%;height:auto;display:block"></div>`;
const logos = ["vue", "react", "svelte", "vanilla", "laravel"].map((k) => STACK_LOGOS[k]).map((l) => `<span style="display:grid;place-items:center;width:38px;height:38px;border-radius:999px;background:#fff"><svg viewBox="0 0 24 24" width="20" height="20" fill="${l.hex}"><path d="${l.path}"/></svg></span>`).join("");

/** Draws a card on `path` of the site: `body(text)` gives the card's HTML from the page's text. */
async function card(path, out, body) {
  const ctx = await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2, colorScheme: "dark" });
  const page = await ctx.newPage();
  await page.goto(SITE + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const html = body(await page.evaluate(() => document.body.innerText));
  await page.evaluate(({ html, mark }) => {
    const font = getComputedStyle(document.querySelector("h1")).fontFamily;
    const style = document.createElement("style");
    // The ribbon behind the page only: the top bar's copy lies over it and would show a seam.
    style.textContent = "body * { visibility: hidden !important; } canvas[data-ribbon], #og, #og * { visibility: visible !important; } .sticky canvas[data-ribbon] { visibility: hidden !important; }";
    document.head.append(style);
    const og = document.createElement("div");
    og.id = "og";
    og.style.cssText = `position:fixed;inset:0;z-index:2147483647;font-family:${font};color:#fff;-webkit-font-smoothing:antialiased`;
    og.innerHTML = `<div style="position:absolute;left:64px;top:56px;display:flex;align-items:center;gap:12px;font-size:21px;font-weight:600;letter-spacing:-.3px">${mark}Midone UI</div>${html}`;
    document.body.append(og);
  }, { html, mark });
  await page.waitForTimeout(400);
  const png = await page.screenshot();
  await ctx.close();
  await sharp(png).resize(1200, 630).jpeg({ quality: 88, mozjpeg: true }).toFile(join(process.cwd(), out));
  console.log("og card", out);
}

const left = (inner) => `<div style="position:absolute;left:64px;top:150px;width:520px">${inner}</div>`;
const h = (t) => `<div style="font-size:50px;line-height:1.04;font-weight:600;letter-spacing:-2px">${t}</div>`;
const sub = (t) => `<div style="margin-top:22px;font-size:20px;line-height:1.45;color:rgba(255,255,255,.66)">${t}</div>`;

await card("/", "site/public/og/midone-ui-v2.jpg", (text) => {
  const components = /(\d+) free components/.exec(text)?.[1] ?? "";
  const rating = /(\d\.\d) from ([\d,]+) ratings/.exec(text);
  const sales = /([\d,]+) template sales since (\d{4})/.exec(text);
  return left(h("The Midone look, as components for React, Vue, Svelte and HTML") + sub(`${components} free components, the blocks built from them, and the admin templates.`) +
    (rating ? `<div style="margin-top:26px;display:flex;align-items:center;gap:3px;font-size:17px;color:rgba(255,255,255,.66)">${star.repeat(5)}<b style="margin-left:8px;color:#fff;font-weight:600">${rating[1]}</b>&nbsp;from ${rating[2]} ratings${sales ? ` · ${sales[1]} template sales` : ""}</div>` : "")) +
    win(MIDONE, "left:640px;top:96px;width:720px;height:450px");
});

await card("/templates/", "site/public/og/midone-templates-v2.jpg", (text) => {
  const midone = /Midone admin dashboard \((\d+) pages\)/.exec(text)?.[1];
  const kez = /four SaaS apps \((\d+) pages\)/.exec(text)?.[1];
  const all = /All access gets all (\d+)/.exec(text)?.[1];
  const price = /Get all access\s*(\$\d+\/yr)/.exec(text)?.[1];
  return left(h("Dashboard templates, in five stacks") + sub(`The Midone admin dashboard${midone ? ` (${midone} pages)` : ""} and Kez's four SaaS apps${kez ? ` (${kez} pages)` : ""}, built from Midone UI.`) +
    `<div style="margin-top:26px;display:flex;align-items:center;gap:8px">${logos}<span style="margin-left:10px;font-size:17px;color:rgba(255,255,255,.66)">All access${all ? `, all ${all}` : ""}${price ? ` · <b style="color:#fff;font-weight:600">${price}</b>` : ""}</span></div>`) +
    win(KEZ, "left:700px;top:64px;width:640px;height:400px") + win(MIDONE, "left:620px;top:236px;width:640px;height:400px");
});

await browser.close();
