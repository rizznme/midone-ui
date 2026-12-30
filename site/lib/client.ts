// What every page does in the browser: the stack you read and see the
// components in, copy buttons, and the live demos.
import { initCommand } from "../../registry/vanilla/command.js";
import { initRibbon } from "./ribbon";
import { regionOf } from "./store";
import { initAttribution } from "./attribution";
import { initScrollArea } from "../../registry/vanilla/scroll-area.js";

initRibbon();


// The rail's list of components scrolls in a Scroll Area, opened at the page you are on.
document.querySelectorAll<HTMLElement>("[data-side-menu]").forEach((menu) => {
  initScrollArea(menu);
  const viewport = menu.querySelector<HTMLElement>('[data-midone-part="viewport"]');
  const active = menu.querySelector<HTMLElement>('a[aria-current="page"]');
  if (viewport && active) viewport.scrollTop = Math.max(0, active.offsetTop - viewport.clientHeight / 3);
  // The fade at the top only once something has scrolled under it.
  const mark = () => menu.toggleAttribute("data-scrolled", (viewport?.scrollTop ?? 0) > 0);
  viewport?.addEventListener("scroll", mark, { passive: true });
  mark();
});

const html = document.documentElement;

// Regional prices (lib/store.ts REGIONS): a visitor whose browser keeps time in one of those
// countries gets every plan's regional price and checkout, and the pages name the country. The
// pages hold both prices (components/store/PlanPrice.astro).
let zone = "";
try {
  zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
} catch {
  // No time zone to go by: the list price.
}
const country = regionOf(zone);
if (country) {
  for (const el of document.querySelectorAll<HTMLElement>("[data-list-price]")) el.hidden = true;
  for (const el of document.querySelectorAll<HTMLElement>("[data-regional]")) el.hidden = false;
  for (const el of document.querySelectorAll<HTMLElement>("[data-region-name]")) el.textContent = country;
  for (const a of document.querySelectorAll<HTMLAnchorElement>("a[data-regional-href]")) a.href = a.dataset.regionalHref!;
}
// After the regional swap, so whichever checkout the page ends up with carries the source.
initAttribution();
type Stack = "react" | "vue" | "svelte" | "vanilla";
const save = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {}
};

document.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  const stack = target.closest<HTMLElement>("[data-set-stack]")?.dataset.setStack as Stack | undefined;
  if (stack && stack !== html.dataset.stack) {
    html.dataset.stack = stack;
    save("midone-stack", stack);
    for (const demo of live) if (!demo.el.dataset.fixedStack) demo.show(stack);
  }
  const copy = target.closest<HTMLElement>("[data-copy]");
  if (copy) copyText(copy);
  // A component's stage: at a phone's width, or the whole screen.
  const phone = target.closest<HTMLElement>("[data-stage-phone]");
  const full = target.closest<HTMLElement>("[data-stage-full]");
  const stage = (phone ?? full)?.closest("[data-sheet-content], main")?.querySelector<HTMLElement>("[data-stage]");
  if (phone && stage) phone.setAttribute("aria-pressed", String(stage.toggleAttribute("data-phone")));
  if (full && stage) stage.requestFullscreen?.();
});

async function copyText(button: HTMLElement) {
  const text = button.dataset.copy ?? "";
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // No clipboard API on a plain http address: the old way still works there.
    const area = Object.assign(document.createElement("textarea"), { value: text });
    document.body.append(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
  const label = button.querySelector("[data-copy-label]");
  if (!label) return;
  const before = label.textContent;
  label.textContent = "Copied";
  setTimeout(() => (label.textContent = before), 1500);
}

// Each stack's demos load only when that stack is first shown.
const loaders: Record<Stack, () => Promise<(name: string, el: HTMLElement) => () => void>> = {
  react: () => import("../../playground/demos/react").then((m) => m.mountReactDemo),
  vue: () => import("../../playground/demos/vue").then((m) => m.mountVueDemo),
  svelte: () => import("../../playground/demos/svelte").then((m) => m.mountSvelteDemo),
  vanilla: () => import("../../playground/demos/vanilla").then((m) => m.mountVanillaDemo),
};

type Demo = { el: HTMLElement; show: (stack: Stack) => Promise<void>; stop: () => void };
const live: Demo[] = [];
/** Starts every demo inside root, in its fixed stack or the picked one. */
function mountDemos(root: ParentNode) {
  for (const el of root.querySelectorAll<HTMLElement>("[data-live-demo]")) {
    let stop: (() => void) | null = null;
    let shown = "";
    const demo: Demo = {
      el,
      async show(stack) {
        shown = stack;
        const mount = await loaders[stack]();
        if (shown !== stack || !el.isConnected) return; // picked another, or closed, while this one loaded
        stop?.();
        const box = document.createElement("div");
        el.replaceChildren(box);
        stop = mount(el.dataset.liveDemo!, box);
      },
      stop() {
        shown = "";
        stop?.();
        stop = null;
      },
    };
    live.push(demo);
    demo.show((el.dataset.fixedStack ?? html.dataset.stack ?? "react") as Stack);
  }
}
/** Stops the demos inside root and forgets them, before root's content goes. */
function unmountDemos(root: Node) {
  for (let i = live.length - 1; i >= 0; i--) {
    if (!root.contains(live[i].el)) continue;
    live[i].stop();
    live.splice(i, 1);
  }
}
mountDemos(document);

// The home page's blocks (home/BlockShowcase.astro): picking one (its name in the list, or the
// arrows) stops the one running and starts it in its place, in the picked stack; the width
// buttons narrow the stage to a tablet's or a phone's.
const showcase = document.querySelector<HTMLElement>("[data-showcase]");
if (showcase) {
  type ShowBlock = { name: string; title: string; group: string; description: string; pro?: { light: string; dark: string; width: number; height: number } };
  const blocks = JSON.parse(showcase.dataset.blocks ?? "[]") as ShowBlock[];
  const stage = showcase.querySelector<HTMLElement>("[data-showcase-stage]")!;
  const frame = showcase.querySelector<HTMLElement>("[data-showcase-frame]")!;
  const well = showcase.querySelector<HTMLElement>("[data-showcase-well]")!;
  const set = (selector: string, text: string) => showcase.querySelectorAll(selector).forEach((el) => (el.textContent = text));
  let at = 0;
  const pick = (index: number, scroll = false) => {
    at = (index + blocks.length) % blocks.length;
    const block = blocks[at];
    unmountDemos(stage);
    if (block.pro) {
      // A Pro block: its demo shows it alone (site/public/embed/isolate.js), no wider than it is on
      // its page, in the site's look; its height comes when it has drawn.
      // Drawn at the block's own width and scaled down until all of it fits the stage, in its middle.
      const box = document.createElement("div");
      box.className = "relative shrink-0 opacity-0 transition-opacity duration-300";
      box.dataset.showcaseBox = "";
      box.dataset.width = String(block.pro.width);
      box.dataset.height = String(block.pro.height);
      const iframe = document.createElement("iframe");
      iframe.src = html.classList.contains("dark") ? block.pro.dark : block.pro.light;
      iframe.title = `${block.title}, live`;
      iframe.dataset.showcaseLive = "";
      iframe.setAttribute("allowtransparency", "true");
      iframe.className = "absolute top-0 left-0 origin-top-left border-0 bg-transparent";
      iframe.style.colorScheme = "normal";
      box.append(iframe);
      well.dataset.loading = "";
      stage.replaceChildren(box);
      fitShowcase();
    } else {
      delete well.dataset.loading;
      const demo = document.createElement("div");
      demo.dataset.liveDemo = block.name;
      demo.className = "flex w-full min-w-0 justify-center [&>div]:flex [&>div]:w-full [&>div]:min-w-0 [&>div]:justify-center";
      stage.replaceChildren(demo);
      mountDemos(stage);
    }
    for (const el of showcase.querySelectorAll<HTMLElement>("[data-showcase-free]")) el.hidden = !!block.pro;
    for (const el of showcase.querySelectorAll<HTMLElement>("[data-showcase-pro], [data-showcase-buy]")) el.hidden = !block.pro;
    set("[data-showcase-title]", block.title);
    set("[data-showcase-group]", block.group);
    set("[data-showcase-text]", block.description);
    set("[data-showcase-command-text]", `npx midone-ui add ${block.name}`);
    showcase.querySelector<HTMLElement>("[data-showcase-command]")!.dataset.copy = `npx midone-ui add ${block.name}`;
    showcase.querySelector<HTMLAnchorElement>("[data-showcase-open]")!.href = `/blocks/${block.name}/`;
    showcase.querySelector<HTMLAnchorElement>("[data-showcase-open]")!.setAttribute("aria-label", block.pro ? "Open" : "Code");
    for (const button of showcase.querySelectorAll<HTMLElement>("[data-showcase-pick]")) {
      const on = Number(button.dataset.showcasePick) === at;
      button.setAttribute("aria-pressed", String(on));
      // The row of chips on a phone keeps the picked one in view, without moving the page.
      if (on && scroll) button.parentElement?.parentElement?.scrollTo({ left: button.offsetLeft - 16, behavior: "smooth" });
    }
  };
  /** The Pro block's frame, scaled to fit the stage inside its padding (and the width picked). */
  function fitShowcase() {
    const box = stage.querySelector<HTMLElement>("[data-showcase-box]");
    const live = box?.querySelector<HTMLIFrameElement>("iframe");
    if (!box || !live) return;
    const style = getComputedStyle(frame);
    const room = {
      width: frame.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight),
      height: well.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom),
    };
    // No wider than the room (a tablet's or a phone's width picked: it lays itself out for it), and
    // scaled down only when it is taller than the stage.
    const width = Math.min(Number(box.dataset.width), Math.floor(room.width));
    const height = Number(box.dataset.height);
    const k = Math.min(1, room.height / height);
    live.style.width = `${width}px`;
    live.style.height = `${height}px`;
    live.style.transform = `scale(${k})`;
    box.style.width = `${width * k}px`;
    box.style.height = `${height * k}px`;
  }
  addEventListener("resize", fitShowcase);
  frame.addEventListener("transitionend", fitShowcase);
  // A Pro block has drawn: its height, and the spinner goes.
  addEventListener("message", (event) => {
    if (!DEMO_ORIGINS.includes(event.origin) || event.data?.source !== "midone-block") return;
    const live = stage.querySelector<HTMLIFrameElement>("[data-showcase-live]");
    if (!live || live.contentWindow !== event.source) return;
    const box = live.parentElement as HTMLElement;
    box.dataset.height = String(Math.max(80, Math.min(4000, Number(event.data.height) || 600)));
    fitShowcase();
    box.classList.remove("opacity-0");
    delete well.dataset.loading;
  });
  if (blocks[0]?.pro) queueMicrotask(() => pick(0));
  showcase.addEventListener("click", (event) => {
    const target = event.target as HTMLElement;
    const picked = target.closest<HTMLElement>("[data-showcase-pick]");
    if (picked) pick(Number(picked.dataset.showcasePick));
    const step = target.closest<HTMLElement>("[data-showcase-step]");
    if (step) pick(at + Number(step.dataset.showcaseStep), true);
    if (target.closest("[data-showcase-reload]")) pick(at);
    const width = target.closest<HTMLElement>("[data-showcase-width]");
    if (width) {
      // The frame's own padding (p-5, sm:p-10) goes on top, so the block gets the whole width.
      const pad = parseFloat(getComputedStyle(frame).paddingLeft) * 2;
      frame.style.maxWidth = width.dataset.showcaseWidth === "full" ? "" : `${Number(width.dataset.showcaseWidth) + pad}px`;
      for (const b of showcase.querySelectorAll("[data-showcase-width]")) b.setAttribute("aria-pressed", String(b === width));
    }
  });
}

// What the visitor saved with a page's Save button: in this browser only, newest first.
type Saved = { href: string; label: string };
const SAVED_KEY = "midone-saved";
const savedList = (): Saved[] => {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY) ?? "[]");
  } catch {
    return [];
  }
};
function syncSaveButtons() {
  const hrefs = new Set(savedList().map((s) => s.href));
  document.querySelectorAll<HTMLElement>("[data-save]").forEach((b) => {
    const on = hrefs.has(b.dataset.save!);
    b.setAttribute("aria-pressed", String(on));
    const label = b.querySelector("[data-save-label]");
    if (label) label.textContent = on ? "Saved" : "Save";
  });
}
document.addEventListener("click", (event) => {
  const button = (event.target as HTMLElement).closest<HTMLElement>("[data-save]");
  if (!button) return;
  const href = button.dataset.save!;
  const list = savedList();
  const next = list.some((s) => s.href === href) ? list.filter((s) => s.href !== href) : [{ href, label: button.dataset.saveTitle ?? href }, ...list];
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(next));
  } catch {}
  syncSaveButtons();
  catalogApply();
});
syncSaveButtons();
// A page fetched into the slide-over brings its own Save button; checked once a frame at most, as
// live demos change the page all the time.
let saveFrame = 0;
new MutationObserver(() => (saveFrame ||= requestAnimationFrame(() => ((saveFrame = 0), syncSaveButtons())))).observe(document.body, { childList: true, subtree: true });

// The home page's list of everything (home/CatalogIndex.astro): a tab shows one kind (or New, or
// Saved), and the search narrows it to names that have the words typed.
const catalog = document.querySelector<HTMLElement>("[data-catalog]");
let catalogKind = "all";
/** As many rows as the shown entries need over the columns that fit (the list's --cols). */
function catalogRows() {
  const list = catalog?.querySelector<HTMLElement>("[data-catalog-list]");
  if (!list) return;
  const cols = Number(getComputedStyle(list).getPropertyValue("--cols")) || 5;
  const shown = list.querySelectorAll("[data-kind]:not([hidden])").length;
  list.style.setProperty("--rows", String(Math.max(1, Math.ceil(shown / cols))));
}
function catalogApply() {
  if (!catalog) return;
  const query = (catalog.querySelector<HTMLInputElement>("[data-catalog-search]")?.value ?? "").trim().toLowerCase();
  const fits = (label: string) => !query || query.split(/\s+/).every((w) => label.toLowerCase().includes(w));
  const list = catalog.querySelector<HTMLElement>("[data-catalog-list]")!;
  const savedUl = catalog.querySelector<HTMLElement>("[data-saved-list]")!;
  const empty = catalog.querySelector<HTMLElement>("[data-catalog-empty]")!;
  const saved = savedList();
  const count = catalog.querySelector('[data-count="saved"]');
  if (count) count.textContent = String(saved.length);
  let shown = 0;
  if (catalogKind === "saved") {
    list.hidden = true;
    savedUl.hidden = false;
    const mine = saved.filter((s) => fits(s.label));
    savedUl.replaceChildren(...mine.map((s) => {
      const li = document.createElement("li");
      const a = Object.assign(document.createElement("a"), { href: s.href, textContent: s.label });
      a.className = "inline-flex h-8 items-center rounded-full border border-glass/[0.12] px-3.5 text-sm text-glass/80 transition-colors hover:bg-glass/[0.06] hover:text-glass";
      li.append(a);
      return li;
    }));
    shown = mine.length;
    empty.textContent = saved.length ? "Nothing saved matches." : "Nothing saved yet: a component's or a block's page has a Save button.";
  } else {
    list.hidden = false;
    savedUl.hidden = true;
    for (const li of list.querySelectorAll<HTMLElement>("[data-kind]")) {
      const kind = catalogKind === "all" || (catalogKind === "new" ? li.hasAttribute("data-new") : li.dataset.kind === catalogKind);
      li.hidden = !(kind && fits(li.textContent ?? ""));
      if (!li.hidden) shown++;
    }
    empty.textContent = "Nothing matches. The top bar's search (⌘K) looks through every page.";
    catalogRows();
  }
  empty.hidden = shown > 0;
}
catalogApply();
addEventListener("resize", catalogRows);
catalog?.addEventListener("click", (event) => {
  const tab = (event.target as HTMLElement).closest<HTMLElement>("[data-catalog-tab]");
  if (!tab) return;
  catalogKind = tab.dataset.catalogTab!;
  for (const t of catalog.querySelectorAll("[data-catalog-tab]")) t.setAttribute("aria-selected", String(t === tab));
  catalogApply();
});
catalog?.querySelector("[data-catalog-search]")?.addEventListener("input", catalogApply);

// The top bar's search (⌘K): picking an entry opens its page.
document.querySelectorAll<HTMLElement>("[data-site-search]").forEach((el) => initCommand(el, { onSelect: (value: string) => (location.href = value) }));

// The top menu's panels (Header.astro): a click on Products or Resources opens its panel and
// closes the other; a click outside, Escape, or focus moving out closes it.
const topMenus = [...document.querySelectorAll<HTMLElement>("[data-top-menu]")];
function openTopMenu(menu: HTMLElement | null) {
  for (const m of topMenus) {
    const on = m === menu;
    m.toggleAttribute("data-open", on);
    m.querySelector("[data-top-menu-trigger]")?.setAttribute("aria-expanded", String(on));
  }
}
for (const m of topMenus) {
  m.querySelector("[data-top-menu-trigger]")?.addEventListener("click", () => openTopMenu(m.hasAttribute("data-open") ? null : m));
  m.addEventListener("focusout", (event) => {
    if (m.hasAttribute("data-open") && !m.contains(event.relatedTarget as Node | null)) openTopMenu(null);
  });
}
document.addEventListener("click", (event) => {
  if (!(event.target as HTMLElement).closest("[data-top-menu]")) openTopMenu(null);
});
document.addEventListener("keydown", (event) => {
  const open = topMenus.find((m) => m.hasAttribute("data-open"));
  if (event.key !== "Escape" || !open) return;
  openTopMenu(null);
  open.querySelector<HTMLElement>("[data-top-menu-trigger]")?.focus();
});

// Who is signed in (Header.astro): the page is static and shows "Sign in"; the backend says
// whether someone is, and then their menu takes its place. Without the backend (it is down, or
// the site runs on its own) the page stays as it is.
type Viewer = { name: string; email?: string; avatar: string | null; author: boolean };
const signInLink = document.querySelector<HTMLElement>("[data-sign-in]");
const account = document.querySelector<HTMLElement>("[data-account]");
if (signInLink && account) {
  fetch("/api/session", { headers: { Accept: "application/json" } })
    .then((response) => (response.ok ? response.json() : null))
    .then((data: { user: Viewer | null } | null) => data?.user && showAccount(data.user))
    .catch(() => {});
}
function showAccount(user: Viewer) {
  const avatar = account!.querySelector<HTMLElement>("[data-account-avatar]")!;
  if (user.avatar) {
    const img = document.createElement("img");
    img.src = user.avatar;
    img.alt = "";
    img.referrerPolicy = "no-referrer";
    img.className = "size-full object-cover";
    avatar.replaceChildren(img);
  } else {
    avatar.textContent = (user.name.trim()[0] ?? "?").toUpperCase();
  }
  account!.querySelector("[data-account-name]")!.textContent = user.name;
  account!.querySelector("[data-account-email]")!.textContent = user.email ?? "";
  account!.querySelector<HTMLElement>("[data-account-author]")!.hidden = !user.author;
  signInLink!.hidden = true;
  account!.hidden = false;
}
document.addEventListener("click", async (event) => {
  if (!(event.target as HTMLElement).closest("[data-sign-out]")) return;
  const xsrf = decodeURIComponent(document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]*)/)?.[1] ?? "");
  await fetch("/api/session", { method: "DELETE", headers: { Accept: "application/json", "X-XSRF-TOKEN": xsrf } }).catch(() => null);
  location.reload();
});

// The phone's drawer closes on a click outside it (the dimmed page) or on Escape.
const drawer = document.querySelector<HTMLDetailsElement>("[data-site-menu]");
document.addEventListener("click", (event) => {
  if (drawer?.open && !(event.target as HTMLElement).closest("[data-site-menu] aside, [data-site-menu] summary")) drawer.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && drawer?.open) drawer.open = false;
});

// A gallery's page (a component, a block, a mockup) opens in the slide-over over its gallery
// (ComponentSheet.astro). Each keeps its own address: from the gallery, a card's link fetches that
// page, shows its part here and puts its address in the bar; Back and Forward follow. Opened at its
// address, the page arrives with the slide-over open.
const sheet = document.querySelector<HTMLElement>("[data-component-sheet]");
const sheetScroll = sheet?.querySelector<HTMLElement>("[data-sheet-scroll]");
const sheetPanel = sheet?.querySelector<HTMLElement>("[data-sheet-panel]");
const home = sheet?.dataset.sheetHome ?? location.pathname;
const homeTitle = sheet?.dataset.sheetHomeTitle ?? document.title;
const pages = new Map<string, Promise<{ title: string; html: string } | null>>();
/** A page that opens in this gallery's slide-over: one level under the gallery's own address. */
/** Pages under /docs/ that are writing of their own, not a component: they never open in a slide-over. */
const DOC_PAGES = ["/docs/start/", "/docs/mcp/"];
const opensHere = (path: string) => !!sheet && path !== home && path.startsWith(home) && /^\/[a-z-]+\/[a-z0-9-]+\/$/.test(path) && !DOC_PAGES.includes(path);
// The components' gallery is /components/ but their pages are /docs/<name>/.
const isSheetPath = (path: string) =>
  !!sheet &&
  (home === "/components/"
    ? /^\/docs\/(?!start\/)[a-z0-9-]+\/$/.test(path)
    : // A blocks group (or the blocks' front) opens any block's page, which sits beside the groups.
      home.startsWith("/blocks/")
      ? /^\/blocks\/(?!category\/)[a-z0-9-]+\/$/.test(path)
      : // The home page shows a few of each gallery, and opens any of their pages.
        home === "/"
      ? /^\/(docs\/|blocks\/|mockups\/)[a-z0-9-]+\/$/.test(path) && !DOC_PAGES.includes(path)
      : opensHere(path));

/** The rail marks the page open now: a sub-item's page, or a gallery itself. */
function markRail() {
  const path = location.pathname;
  const mark = (a: Element, on: boolean) => (on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  for (const a of document.querySelectorAll<HTMLElement>("[data-nav-page]")) mark(a, a.dataset.navPage === path);
  for (const a of document.querySelectorAll<HTMLElement>("[data-nav-home]")) mark(a, a.dataset.navHome === path);
  // A page the short list leaves out shows the whole list, so its row is there to see.
  for (const more of document.querySelectorAll<HTMLElement>("[data-nav-more]")) {
    const has = more.querySelector(`[data-nav-page="${path}"]`);
    const inShort = more.querySelector(`[data-nav-short] [data-nav-page="${path}"]`);
    if (has && !inShort && more.querySelector("[data-nav-short]")) more.setAttribute("data-all", "");
  }
}

function fetchPage(path: string) {
  if (!pages.has(path)) {
    pages.set(
      path,
      fetch(path)
        .then((r) => (r.ok ? r.text() : Promise.reject()))
        .then((text) => {
          const doc = new DOMParser().parseFromString(text, "text/html");
          const part = doc.querySelector<HTMLElement>("[data-sheet-content]");
          return part ? { title: doc.title, html: part.outerHTML } : null;
        })
        .catch(() => (pages.delete(path), null)),
    );
  }
  return pages.get(path)!;
}

async function openSheet(path: string, push: boolean) {
  if (!sheet || !sheetScroll) return;
  const page = await fetchPage(path);
  if (!page) return void (location.href = path); // could not fetch it: go there instead
  unmountDemos(sheetScroll);
  sheetScroll.innerHTML = page.html;
  sheetScroll.scrollTop = 0;
  mountDemos(sheetScroll);
  fitIn(sheetScroll);
  fitFrames(sheetScroll);
  sheet.hidden = false;
  sheet.dataset.state = "open";
  html.style.overflow = "hidden";
  if (push) history.pushState({ sheet: path }, "", path);
  document.title = page.title;
  markRail();
  sheetPanel?.focus({ preventScroll: true });
}

function closeSheet(push: boolean) {
  if (!sheet || sheet.hidden) return;
  sheet.hidden = true;
  sheet.dataset.state = "closed";
  html.style.overflow = "";
  if (sheetScroll) {
    unmountDemos(sheetScroll);
    sheetScroll.replaceChildren();
  }
  if (push) history.pushState({}, "", home);
  document.title = homeTitle;
  markRail();
}

/** A hand-drawn arrow over a pinged card's top right corner: it comes in from outside, loops once
 *  and points down at the card; site.css draws it in, then lets it nod. */
function pingArrow() {
  const arrow = Object.assign(document.createElement("span"), { className: "gallery-arrow", ariaHidden: "true" });
  arrow.innerHTML =
    '<svg viewBox="0 0 120 90" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<path class="gallery-arrow-line" pathLength="1" d="M112 6C84 2 62 16 66 32C70 48 92 46 88 31C84 17 56 20 42 40C34 52 28 64 22 80" />' +
    '<path class="gallery-arrow-head" d="M31.3 72.4L22 80L20 68.2" /></svg>';
  return arrow;
}

/** Brings a gallery's card into view and pings it, as a map marks a place. */
function ping(key: string) {
  const card = document.querySelector<HTMLElement>(`[data-gallery-item="${CSS.escape(key)}"]`);
  if (!card) return;
  card.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
  card.querySelector(".gallery-ping")?.remove();
  card.classList.remove("is-pinged");
  void card.offsetWidth; // so the animation starts again on a second ping
  card.classList.add("is-pinged");
  const dot = Object.assign(document.createElement("span"), { className: "gallery-ping", ariaHidden: "true" });
  card.querySelector(".gallery-arrow")?.remove();
  card.append(dot, pingArrow());
  setTimeout(() => {
    card.classList.remove("is-pinged");
    dot.remove();
    card.querySelector(".gallery-arrow")?.remove();
  }, 3200);
}

document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const target = event.target as HTMLElement;

  // The rail: a sub-item goes to its card in its gallery; a gallery's own name goes to its top.
  // On that gallery already (or one of its pages, open over it), it stays: closes the slide-over
  // and scrolls there.
  const railLink = target.closest<HTMLAnchorElement>("a[data-gallery-link]");
  if (railLink && (railLink.pathname === location.pathname || railLink.pathname === home)) {
    event.preventDefault();
    drawer?.removeAttribute("open");
    closeSheet(false);
    const key = railLink.hash.slice(1);
    history.pushState({}, "", railLink.pathname + railLink.hash);
    markRail();
    if (key) ping(key);
    else scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (!sheet) return;
  const link = target.closest<HTMLAnchorElement>("a[data-sheet-link]");
  if (link && isSheetPath(link.pathname)) {
    event.preventDefault();
    if (link.pathname !== location.pathname) openSheet(link.pathname, true);
    return;
  }
  if (target.closest("[data-sheet-close], [data-sheet-backdrop]")) {
    event.preventDefault();
    closeSheet(true);
  }
});

if (sheet) {
  if (!sheet.hidden) html.style.overflow = "hidden";
  // Escape closes the slide-over, unless a popup is open (a demo's menu, dialog or select, the
  // search): that one closes first. Caught before Zag's own handler, while it is still open.
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Escape" || sheet.hidden || drawer?.open) return;
      if (!document.querySelector('[data-scope][data-part="content"][data-state="open"]')) closeSheet(true);
    },
    { capture: true },
  );
  // Hovering a card starts fetching its page, so it opens without a wait.
  document.addEventListener("pointerover", (event) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>("a[data-sheet-link]");
    if (link && isSheetPath(link.pathname)) fetchPage(link.pathname);
  });
}

addEventListener("popstate", () => {
  if (isSheetPath(location.pathname)) openSheet(location.pathname, false);
  else {
    closeSheet(false);
    markRail();
    if (location.hash) ping(location.hash.slice(1));
  }
});

// Arriving from the rail of another page: ping the card the address names, once the page has
// laid out (its pictures loaded), so the scroll lands where the card ends up.
if (location.hash && (!sheet || sheet.hidden)) {
  const go = () => requestAnimationFrame(() => ping(location.hash.slice(1)));
  if (document.readyState === "complete") go();
  else addEventListener("load", go, { once: true });
}

// The rail's Components folds and unfolds on its chevron, without leaving the page.
document.addEventListener("click", (event) => {
  const toggle = (event.target as HTMLElement).closest<HTMLElement>("[data-nav-toggle]");
  if (!toggle) return;
  const parent = toggle.closest<HTMLElement>("[data-nav-parent]")!;
  const open = !parent.hasAttribute("data-open");
  parent.toggleAttribute("data-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  parent.querySelector<HTMLElement>("[data-nav-children]")!.inert = !open;
});

// "Show all" under a long list: the whole list by group, or back to the few.
document.addEventListener("click", (event) => {
  const more = (event.target as HTMLElement).closest("[data-nav-more-toggle]")?.closest("[data-nav-more]");
  more?.toggleAttribute("data-all");
});

// The rail folds to its icons and opens again; remembered (Base.astro applies it before paint).
document.addEventListener("click", (event) => {
  if (!(event.target as HTMLElement).closest("[data-rail-toggle]")) return;
  const fold = html.dataset.rail !== "collapsed";
  if (fold) html.dataset.rail = "collapsed";
  else delete html.dataset.rail;
  save("midone-rail", fold ? "collapsed" : "open");
});

// Pictures that fit their box (GalleryCard fit, a mockup's looks in the slide-over): scale each
// down until it fits. offsetWidth/Height are the picture's own size, before any transform.
const fitObserver = new ResizeObserver((entries) => entries.forEach((e) => fitBox(e.target as HTMLElement)));
function fitBox(box: HTMLElement) {
  const inner = box.querySelector<HTMLElement>("[data-fit]");
  if (!inner || !inner.offsetWidth) return;
  const k = Math.min(box.clientWidth / inner.offsetWidth, box.clientHeight / inner.offsetHeight, 1);
  inner.style.transform = `translate(-50%, -50%) scale(${k})`;
  inner.style.opacity = "1";
}
function fitIn(root: ParentNode) {
  for (const box of root.querySelectorAll<HTMLElement>("[data-fit-box]")) {
    fitBox(box);
    fitObserver.observe(box);
  }
}
fitIn(document);

// Light or dark, from the top bar's button or the footer's switch: remembered (Base.astro applies
// it before paint; with nothing picked it is dark), with the browser's bar colored to match. The
// ribbon follows <html>'s class.
function syncThemeButtons() {
  const dark = html.classList.contains("dark");
  document.querySelectorAll<HTMLElement>("[data-theme-toggle]").forEach((b) => b.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode"));
  document.querySelectorAll<HTMLElement>("[data-theme-set]").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.themeSet === "dark") === dark)));
}
function setTheme(dark: boolean) {
  html.classList.toggle("dark", dark);
  try {
    localStorage.setItem("midone-theme", dark ? "dark" : "light");
  } catch {
    // Private mode: it lasts for this page.
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#000000" : "#f3f4f7");
  syncThemeButtons();
}
syncThemeButtons();
document.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  if (target.closest("[data-theme-toggle]")) setTheme(!html.classList.contains("dark"));
  const set = target.closest<HTMLElement>("[data-theme-set]");
  if (set) setTheme(set.dataset.themeSet === "dark");
});

// A Pro block's live frame (ProBlockDetail.astro): the demo draws the block alone at the frame's
// width (Desktop, Tablet, Phone), scaled down to fit the slide-over, and says how tall it is
// (site/public/embed/isolate.js posts { source: "midone-block", height }); the look buttons load
// it again in another look.
// The demos' origin, or the local pass-through of them (ops/scripts/demo-proxy.mjs) while the site runs locally.
const DEMO_ORIGINS = ["https://demo.midone-ui.com", "http://localhost:4347"];
function fitFrame(viewer: HTMLElement) {
  const box = viewer.querySelector<HTMLElement>("[data-frame-box]");
  const scale = viewer.querySelector<HTMLElement>("[data-frame-scale]");
  const frame = viewer.querySelector<HTMLIFrameElement>("[data-block-frame]");
  if (!box || !scale || !frame) return;
  const width = Number(viewer.dataset.width ?? 1280);
  const height = Number(viewer.dataset.height ?? 600);
  const k = Math.min(1, box.clientWidth / width);
  scale.style.width = `${width}px`;
  scale.style.transform = k < 1 ? `scale(${k})` : "";
  frame.style.height = `${height}px`;
  box.style.height = `${Math.ceil(height * k)}px`;
  // Narrower than the box: in its middle.
  scale.style.marginInline = k < 1 ? "" : "auto";
}
function fitFrames(root: ParentNode = document) {
  for (const viewer of root.querySelectorAll<HTMLElement>("[data-block-viewer]")) {
    // First shown: in the site's look, as the gallery's cards are.
    if (!viewer.dataset.started) {
      viewer.dataset.started = "1";
      // (After this script has run: the click listener below is in place by then.)
      if (html.classList.contains("dark")) queueMicrotask(() => viewer.querySelector<HTMLButtonElement>('[data-frame-look="dark"]')?.click());
    }
    fitFrame(viewer);
  }
}
fitFrames();
addEventListener("resize", () => fitFrames());
addEventListener("message", (event) => {
  if (!DEMO_ORIGINS.includes(event.origin) || event.data?.source !== "midone-block") return;
  for (const frame of document.querySelectorAll<HTMLIFrameElement>("[data-block-frame]")) {
    if (frame.contentWindow !== event.source) continue;
    const viewer = frame.closest<HTMLElement>("[data-block-viewer]");
    if (!viewer) continue;
    viewer.dataset.height = String(Math.max(120, Math.min(4000, Number(event.data.height) || 600)));
    viewer.dataset.ready = "";
    fitFrame(viewer);
  }
});
document.addEventListener("click", (event) => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-frame-width], [data-frame-look]");
  const viewer = button?.closest<HTMLElement>("[data-block-viewer]");
  if (!button || !viewer) return;
  const kind = button.dataset.frameWidth ? "width" : "look";
  for (const b of viewer.querySelectorAll<HTMLButtonElement>(kind === "width" ? "[data-frame-width]" : "[data-frame-look]")) b.setAttribute("aria-pressed", String(b === button));
  if (kind === "width") {
    viewer.dataset.width = button.dataset.frameWidth;
    fitFrame(viewer);
  } else {
    const frame = viewer.querySelector<HTMLIFrameElement>("[data-block-frame]");
    // It loads again in the other look: the spinner shows until it has drawn.
    if (frame) {
      delete viewer.dataset.ready;
      frame.src = `${frame.dataset.srcBase}${button.dataset.frameLook}`;
    }
  }
});

// The gallery's live cards (LiveThumb.astro): a card's block runs in a frame while the card is in
// or near view, drawn at the block's own width and scaled to the card; its picture shows until the
// block has drawn, and again once the frame goes. At most LIVE_LOADING start at once (each is a
// whole demo app starting), and at most LIVE_MAX run at once: the ones out of view go first.
const LIVE_LOADING = 4;
const LIVE_MAX = 16;
const look = () => (html.classList.contains("dark") ? "dark" : "light");
const liveQueue: HTMLElement[] = [];
const liveLoading = new Set<HTMLElement>();
const liveOn = new Set<HTMLElement>();
const inView = new Set<HTMLElement>();

/** The whole block, scaled down until it fits the picture, in its middle. */
function thumbScale(thumb: HTMLElement) {
  const frame = thumb.querySelector<HTMLIFrameElement>("iframe");
  if (!frame) return;
  const width = Number(thumb.dataset.width);
  const height = Number(thumb.dataset.height);
  const k = Math.min(1, thumb.clientWidth / width, thumb.clientHeight / height);
  frame.style.width = `${width}px`;
  frame.style.height = `${height}px`;
  frame.style.transform = `scale(${k})`;
  frame.style.left = `${(thumb.clientWidth - width * k) / 2}px`;
  frame.style.top = `${(thumb.clientHeight - height * k) / 2}px`;
}
function startThumb(thumb: HTMLElement) {
  liveLoading.add(thumb);
  thumb.dataset.loading = "";
  const frame = document.createElement("iframe");
  frame.src = thumb.dataset[look() === "dark" ? "srcDark" : "srcLight"]!;
  frame.tabIndex = -1;
  frame.setAttribute("aria-hidden", "true");
  frame.className = "absolute top-0 left-0 origin-top-left border-0 bg-transparent opacity-0 transition-opacity duration-300";
  frame.setAttribute("allowtransparency", "true");
  frame.style.colorScheme = "normal";
  thumb.append(frame);
  liveOn.add(thumb);
  thumbScale(thumb);
  // A demo that never says it drew: the next one starts anyway after a while.
  thumb.dataset.timer = String(setTimeout(() => thumbReady(thumb), 8000));
}
function thumbReady(thumb: HTMLElement) {
  clearTimeout(Number(thumb.dataset.timer));
  delete thumb.dataset.loading;
  const frame = thumb.querySelector<HTMLIFrameElement>("iframe");
  if (frame) frame.classList.remove("opacity-0");
  for (const pic of thumb.querySelectorAll<HTMLElement>("[data-thumb-picture]")) pic.style.opacity = "0";
  liveLoading.delete(thumb);
  nextThumb();
}
function stopThumb(thumb: HTMLElement) {
  clearTimeout(Number(thumb.dataset.timer));
  delete thumb.dataset.loading;
  thumb.querySelector("iframe")?.remove();
  for (const pic of thumb.querySelectorAll<HTMLElement>("[data-thumb-picture]")) pic.style.opacity = "";
  liveOn.delete(thumb);
  liveLoading.delete(thumb);
}
function nextThumb() {
  while (liveLoading.size < LIVE_LOADING) {
    while (liveQueue.length && !inView.has(liveQueue[0])) liveQueue.shift();
    const thumb = liveQueue[0];
    if (!thumb) return;
    if (liveOn.size >= LIVE_MAX) {
      const far = [...liveOn].find((t) => !inView.has(t));
      if (!far) return;
      stopThumb(far);
    }
    liveQueue.shift();
    startThumb(thumb);
  }
}
const thumbs = document.querySelectorAll<HTMLElement>("[data-live-thumb]");
if (thumbs.length && "IntersectionObserver" in window) {
  const near = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const thumb = e.target as HTMLElement;
        if (e.isIntersecting) {
          inView.add(thumb);
          if (!liveOn.has(thumb) && !liveQueue.includes(thumb)) liveQueue.push(thumb);
        } else {
          inView.delete(thumb);
        }
      }
      nextThumb();
    },
    { rootMargin: "200px 0px" },
  );
  // Far out of view (a few screens away): its frame goes, so memory stays bounded while scrolling.
  const far = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (!e.isIntersecting && liveOn.has(e.target as HTMLElement)) stopThumb(e.target as HTMLElement);
      nextThumb();
    },
    { rootMargin: "1600px 0px" },
  );
  for (const t of thumbs) {
    near.observe(t);
    far.observe(t);
  }
  addEventListener("message", (event) => {
    if (!DEMO_ORIGINS.includes(event.origin) || event.data?.source !== "midone-block") return;
    for (const t of liveOn) {
      if (t.querySelector("iframe")?.contentWindow !== event.source) continue;
      // Its height as drawn now (with isolate.js's room around it), so it fits as it is.
      if (event.data.height) t.dataset.height = String(Math.max(80, Math.min(4000, Number(event.data.height))));
      thumbScale(t);
      thumbReady(t);
    }
  });
  addEventListener("resize", () => liveOn.forEach(thumbScale));
  // The site's look changed: the running frames draw in the new one.
  new MutationObserver(() => {
    for (const t of liveOn) {
      const frame = t.querySelector<HTMLIFrameElement>("iframe");
      const src = t.dataset[look() === "dark" ? "srcDark" : "srcLight"]!;
      if (frame && !frame.src.endsWith(src.slice(src.indexOf("?")))) frame.src = src;
    }
  }).observe(html, { attributes: true, attributeFilter: ["class"] });
}

// A detail frame whose demo never says the block has drawn (it failed to find it, or is slow):
// shown anyway a few seconds after it loaded, so the spinner never stays for good.
document.addEventListener(
  "load",
  (event) => {
    const frame = event.target as HTMLElement;
    if (!(frame instanceof HTMLIFrameElement) || !frame.matches("[data-block-frame]")) return;
    const viewer = frame.closest<HTMLElement>("[data-block-viewer]");
    if (viewer) setTimeout(() => (viewer.dataset.ready = ""), 6000);
  },
  true,
);

// A blocks group's cards beyond the first few (BlockCategoryView.astro): they come in a dozen at a
// time as the page nears its end, so a long group doesn't start everything at once.
const REVEAL_STEP = 12;
for (const more of document.querySelectorAll<HTMLElement>("[data-reveal-more]")) {
  const grid = more.previousElementSibling as HTMLElement | null;
  if (!grid?.matches("[data-reveal]")) continue;
  const reveal = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      const hidden = [...grid.querySelectorAll<HTMLElement>("[data-reveal-item][hidden]")];
      for (const item of hidden.slice(0, REVEAL_STEP)) item.hidden = false;
      if (hidden.length <= REVEAL_STEP) {
        reveal.disconnect();
        more.remove();
      }
    },
    { rootMargin: "400px 0px" },
  );
  reveal.observe(more);
}

// The ribbon steps back behind the content (site.css dims it under html[data-past-hero]): on the
// home page once it is scrolled past its hero ([data-hero]), on every other page from the start.
{
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (!hero) html.setAttribute("data-past-hero", "");
  else {
    const past = () => html.toggleAttribute("data-past-hero", scrollY > hero.getBoundingClientRect().bottom + scrollY);
    past();
    addEventListener("scroll", past, { passive: true });
    addEventListener("resize", past);
  }
}
