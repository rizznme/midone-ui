// The templates' blocks for the blocks gallery: every card of every page of the Midone template,
// of Kez, of Rocketman and of Tailwise, as the live demos draw them (demo.midone-ui.com, with site/public/embed/isolate.js,
// which also shows one block alone in the gallery's frames).
//
//   node scripts/template-blocks.mjs list [source]    every page's cards, with what is in each,
//                                            into scripts/.template-blocks-raw.json (one source:
//                                            only its pages are listed again)
//   node scripts/template-blocks.mjs shots [slug|source]   a picture of each block in
//                                            site/lib/template-blocks.json (light and dark, at
//                                            its width on the page) into site/public/blocks/
//
// Between the two, site/lib/template-blocks.json is written from the raw list by
// scripts/template-blocks-catalog.mjs (names, groups, what is left out).
import { chromium } from "playwright";
import sharp from "sharp";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(import.meta.url), "../..");
const DEMO = process.env.DEMO ?? "https://demo.midone-ui.com";
const ISOLATE = readFileSync(join(ROOT, "site/public/embed/isolate.js"), "utf8");
const RAW = join(ROOT, "scripts/.template-blocks-raw.json");
const CATALOG = join(ROOT, "site/lib/template-blocks.json");
const OUT = join(ROOT, "site/public/blocks");

/** Each template's pages, as its menu lists them; Midone's demo is the React one. */
export const SOURCES = {
  midone: {
    base: `${DEMO}/react`,
    pages: ["/", "/dashboards/sales", "/dashboards/finance", "/dashboards/projects", "/products", "/products/grid", "/products/new", "/categories", "/orders", "/orders/detail", "/sellers", "/sellers/profile", "/reviews", "/pos", "/inbox", "/chat", "/calendar", "/files", "/users/cards", "/users/grid", "/users/list", "/profile", "/profile/projects", "/profile/activity", "/account/settings", "/account/password", "/blog/grid", "/blog/list", "/blog/article", "/posts/new", "/pricing/plans", "/pricing/comparison", "/invoice/classic", "/invoice/detailed", "/faq/accordion", "/faq/search", "/faq/topics", "/wizard/steps", "/wizard/split", "/wizard/compact", "/records", "/records/form", "/login", "/register", "/404"],
  },
  // Rocketman (ThemeForest, HTML): its Lucent theme; Waveform has the same cards.
  rocketman: {
    base: `${DEMO}/rocketman/lucent`,
    pages: ["/", "/dashboards/overview-2", "/calendar", "/chat", "/inbox", "/inbox/detail", "/inbox/compose", "/products", "/products/detail", "/orders", "/orders/detail", "/files", "/profile", "/pricing", "/invoice", "/faq", "/timeline", "/crud", "/crud/form", "/wizards/layout-1", "/wizards/layout-2", "/wizards/layout-3", "/login", "/register", "/404"],
  },
  // Tailwise (ThemeForest): its Vue demo in the Echo theme; every theme draws the same cards.
  tailwise: {
    base: `${DEMO}/tailwise/vue`,
    pages: ["/", "/crm", "/hospital", "/factory", "/banking", "/cafe", "/crypto", "/hotel", "/inbox", "/file-manager", "/file-manager/grid", "/point-of-sale", "/chat", "/calendar", "/widgets/creative", "/widgets/dynamic", "/widgets/interactive", "/users", "/departments", "/users/new", "/profile", "/profile/events", "/profile/achievements", "/profile/contacts", "/profile/default", "/settings", "/settings/email", "/settings/security", "/settings/preferences", "/settings/two-factor", "/settings/devices", "/settings/notifications", "/settings/connected-services", "/settings/social-links", "/settings/deactivate", "/billing", "/invoice", "/categories", "/products/new", "/products", "/products/grid", "/transactions", "/transactions/detail", "/sellers", "/sellers/detail", "/reviews", "/login", "/register"],
  },
  kez: {
    base: DEMO,
    pages: ["/billing", "/billing/customers", "/billing/customers/cus_1001", "/billing/subscriptions", "/billing/subscriptions/sub_2001", "/billing/invoices", "/billing/invoices/in_5160", "/billing/payments", "/billing/credits", "/billing/products", "/billing/products/prod_api", "/billing/pricing/plans", "/billing/usage", "/billing/usage/events", "/billing/analytics", "/billing/pricing/builder", "/billing/settings", "/billing/help", "/workforce", "/workforce/schedule", "/workforce/time", "/workforce/timesheets", "/workforce/leave", "/workforce/payroll", "/workforce/reports", "/workforce/employees", "/workforce/employees/emp_114", "/workforce/teams", "/workforce/availability", "/workforce/settings", "/workforce/help", "/energy", "/energy/leads", "/energy/leads/led_127", "/energy/customers", "/energy/customers/cus_302", "/energy/quotes", "/energy/quotes/qt_1027", "/energy/design", "/energy/agreements", "/energy/agreements/agr_528", "/energy/projects", "/energy/projects/prj_212", "/energy/planning", "/energy/work-orders", "/energy/installations", "/energy/inventory", "/energy/products", "/energy/service", "/energy/invoices", "/energy/reports", "/energy/settings", "/energy/help", "/resources", "/resources/schedule", "/resources/people", "/resources/people/elena", "/resources/projects", "/resources/projects/atlas", "/resources/requests", "/resources/forecast", "/resources/skills", "/resources/utilization", "/resources/settings", "/resources/help", "/profile", "/account", "/account/appearance", "/account/notifications", "/account/security", "/account/security/log", "/account/integrations", "/account/api", "/account/billing", "/account/plans", "/account/backup", "/account/advanced", "/account/enterprise", "/account/company", "/team/members", "/team/teams", "/team/teams/finance", "/team/roles", "/team/import", "/team/start", "/people", "/people/alex-morgan", "/company", "/projects", "/activity", "/login", "/register", "/forgot-password", "/reset-password", "/two-factor", "/404", "/500"],
  },
};

/** The look, where each template reads it, before it draws; Kez's tours stay closed. */
function lookScript(look) {
  return `(() => {
    try {
      for (const a of ["billing", "workforce", "energy", "resources"]) localStorage.setItem("kez.tour." + a, "1");
      localStorage.setItem("kez-theme", ${JSON.stringify(look)});
      localStorage.setItem("midone-dark", ${JSON.stringify(look === "dark" ? "1" : "0")});
      localStorage.setItem("rocketman-dark", ${JSON.stringify(look === "dark" ? "1" : "0")});
      localStorage.setItem("tailwise-dark", ${JSON.stringify(look === "dark" ? "1" : "0")});
      localStorage.setItem("tailwise-theme", "echo");
      localStorage.setItem("tailwise-scheme", "default");
    } catch {}
  })()`;
}

/** What is in a block, for its group in the gallery (scripts/template-blocks-catalog.mjs). */
function features() {
  return window.MidoneBlocks.find().map((el, index) => {
    const heading = el.querySelector("h1, h2, h3");
    const r = el.getBoundingClientRect();
    const q = (s) => el.querySelectorAll(s).length;
    const text = el.textContent.replace(/\s+/g, " ").trim();
    return {
      index,
      title: heading ? heading.textContent.trim().replace(/\s+/g, " ") : "",
      width: Math.round(r.width),
      height: Math.round(r.height),
      table: q("table"),
      rows: q("tbody tr"),
      chart: q("canvas") - q(".maplibregl-map canvas"),
      map: q(".maplibregl-map"),
      inputs: q('input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]), textarea, select, [data-scope="select"][data-part="trigger"], [data-scope="date-picker"][data-part="trigger"]'),
      checks: q('input[type="checkbox"], input[type="radio"], [data-scope="switch"], [data-scope="checkbox"]'),
      avatars: q('img[src*="people"], img[src*="avatar"], [data-midone="avatar"]'),
      images: q("img") - q('img[src*="people"], img[src*="avatar"]'),
      buttons: q("button"),
      progress: q('[role="progressbar"]'),
      listItems: q("li, [role=listitem]"),
      tabs: q('[role="tab"]'),
      svgs: [...el.querySelectorAll("svg")].filter((s) => s.getBoundingClientRect().width > 120).length,
      text: text.slice(0, 300),
    };
  });
}

async function steady(page) {
  await page.waitForFunction(() => {
    const w = window;
    const n = w.MidoneBlocks ? w.MidoneBlocks.find().length : -1;
    w.__n = w.__n ?? [];
    w.__n.push(n);
    return w.__n.length > 4 && w.__n.slice(-4).every((x) => x === n);
  }, null, { polling: 200, timeout: 15000 }).catch(() => {});
}

async function list() {
  const browser = await chromium.launch();
  // One source: the others' pages stay as they were listed.
  const one = process.argv[3];
  const out = one ? JSON.parse(readFileSync(RAW, "utf8")).filter((p) => p.source !== one) : [];
  for (const [source, { base, pages }] of Object.entries(SOURCES)) {
    if (one && source !== one) continue;
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await context.addInitScript(lookScript("light"));
    const page = await context.newPage();
    for (const path of pages) {
      await page.goto(`${base}${path}`, { waitUntil: "networkidle" }).catch(() => {});
      await page.addScriptTag({ content: ISOLATE });
      await steady(page);
      // Rocketman's cards carry the <h1>s; its page's name is in its <title> ("Orders - Rocketman Lucent").
      const pageTitle = await page.evaluate((s) => (s === "rocketman" ? document.title.replace(/ - Rocketman.*$/, "") : s === "tailwise" ? document.title.replace(/ - Tailwise.*$/, "") : document.querySelector("h1")?.textContent ?? document.title).trim().replace(/\s+/g, " "), source);
      const blocks = await page.evaluate(features);
      out.push({ source, path, pageTitle, blocks });
      console.log(source, path, blocks.length);
    }
    await context.close();
  }
  await browser.close();
  writeFileSync(RAW, JSON.stringify(out, null, 1));
}

async function shots() {
  const catalog = JSON.parse(readFileSync(CATALOG, "utf8"));
  const only = process.argv[3];
  mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const jobs = catalog.blocks.filter((b) => !only || b.slug === only || b.source === only).flatMap((b) => ["light", "dark"].map((look) => [b, look]));
  let next = 0;
  async function worker() {
    for (;;) {
      const job = jobs[next++];
      if (!job) return;
      const [b, look] = job;
      // At its own width on the page, alone (__pad=0), as the gallery's live cards draw it.
      const width = Math.max(320, b.width);
      const context = await browser.newContext({ viewport: { width, height: 800 } });
      await context.addInitScript(lookScript(look));
      const page = await context.newPage();
      const url = `${SOURCES[b.source].base}${b.path}${b.path.includes("?") ? "&" : "?"}__block=${b.index}&__look=${look}&__pad=0`;
      await page.goto(url, { waitUntil: "networkidle" }).catch(() => {});
      // The live demo carries isolate.js once nginx adds it; until then it is added here.
      if (!(await page.evaluate(() => !!window.MidoneBlocks))) await page.addScriptTag({ content: ISOLATE });
      await page.waitForSelector("html[data-block-ready]", { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(900);
      // No ground (isolate.js draws none): the picture is see-through around the block, as the frame
      // is, and cut to the block itself, so it sits in the middle of a card as the live block does.
      const box = await page.evaluate(() => {
        const t = document.querySelector("[data-block-target]");
        if (!t) return null;
        const r = t.getBoundingClientRect();
        return { x: Math.max(0, r.x), y: Math.max(0, r.y + scrollY), width: Math.ceil(r.width), height: Math.ceil(r.height) };
      });
      // A block taller than the window: the window grows to hold it, so the clip has it all.
      if (box && box.y + box.height > 800) await page.setViewportSize({ width, height: Math.ceil(box.y + box.height) });
      const png = box ? await page.screenshot({ clip: box, omitBackground: true }) : await page.screenshot({ fullPage: true, omitBackground: true });
      await sharp(png).resize({ width: Math.min(960, box?.width ?? width) }).webp({ quality: 80 }).toFile(join(OUT, `${b.slug}-${look}.webp`));
      console.log(b.slug, look);
      await context.close();
    }
  }
  await Promise.all([worker(), worker(), worker(), worker()]);
  await browser.close();
}

const command = process.argv[2];
if (command === "list") await list();
else if (command === "shots") await shots();
else if (command) {
  console.error("usage: node scripts/template-blocks.mjs list|shots [slug]");
  process.exit(2);
}
