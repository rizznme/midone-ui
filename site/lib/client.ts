// What every page does in the browser: light or dark, the stack you read and see the
// components in, copy buttons, and the live demos.
import { initCommand } from "../../registry/vanilla/command.js";
import { initRibbon } from "./ribbon";
import { COMPONENTS_TITLE } from "./seo";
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
type Stack = "react" | "vue" | "svelte" | "vanilla";
const save = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {}
};

document.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  if (target.closest("[data-theme-toggle]")) save("midone-theme", html.classList.toggle("dark") ? "dark" : "light");
  const stack = target.closest<HTMLElement>("[data-set-stack]")?.dataset.setStack as Stack | undefined;
  if (stack && stack !== html.dataset.stack) {
    html.dataset.stack = stack;
    save("midone-stack", stack);
    for (const demo of live) if (!demo.el.dataset.fixedStack) demo.show(stack);
  }
  const copy = target.closest<HTMLElement>("[data-copy]");
  if (copy) copyText(copy);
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

// The top bar's search (⌘K): picking an entry opens its page.
document.querySelectorAll<HTMLElement>("[data-site-search]").forEach((el) => initCommand(el, { onSelect: (value: string) => (location.href = value) }));

// The phone's drawer closes on a click outside it (the dimmed page) or on Escape.
const drawer = document.querySelector<HTMLDetailsElement>("[data-site-menu]");
document.addEventListener("click", (event) => {
  if (drawer?.open && !(event.target as HTMLElement).closest("[data-site-menu] aside, [data-site-menu] summary")) drawer.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && drawer?.open) drawer.open = false;
});

// A component's page opens in the slide-over over the home page (ComponentSheet.astro). Each
// component keeps its own address: from the home page, its links fetch that page, show its part
// here and put its address in the bar; Back and Forward follow. Opened at its address, the
// page arrives with the slide-over open. Elsewhere (Blocks, Templates) the links just go there.
const sheet = document.querySelector<HTMLElement>("[data-component-sheet]");
const sheetScroll = sheet?.querySelector<HTMLElement>("[data-sheet-scroll]");
const COMPONENT_PATH = /^\/docs\/(?!start\/)[a-z-]+\/$/;
const pages = new Map<string, Promise<{ title: string; html: string } | null>>();

/** The rail marks the open component, or Components itself when none is open. */
function markRail(name: string | null) {
  const mark = (a: Element, on: boolean) => (on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  for (const a of document.querySelectorAll<HTMLElement>("[data-nav-component]")) mark(a, a.dataset.navComponent === name);
  for (const a of document.querySelectorAll("[data-nav-home]")) mark(a, !name);
  // A component the short list leaves out shows the whole list, so its row is there to see.
  if (name && !document.querySelector(`[data-nav-short] [data-nav-component="${name}"]`))
    for (const a of document.querySelectorAll(`[data-nav-component="${name}"]`)) a.closest("[data-nav-more]")?.setAttribute("data-all", "");
}

function fetchPage(path: string) {
  if (!pages.has(path)) {
    pages.set(
      path,
      fetch(path)
        .then((r) => (r.ok ? r.text() : Promise.reject()))
        .then((text) => {
          const doc = new DOMParser().parseFromString(text, "text/html");
          const part = doc.querySelector("[data-sheet-content]");
          return part ? { title: doc.title, html: part.outerHTML } : null;
        })
        .catch(() => (pages.delete(path), null)),
    );
  }
  return pages.get(path)!;
}

function showSheet() {
  if (!sheet) return;
  sheet.hidden = false;
  sheet.dataset.state = "open";
  html.style.overflow = "hidden";
}

async function openComponent(path: string, push: boolean) {
  if (!sheet || !sheetScroll) return;
  const page = await fetchPage(path);
  if (!page) return void (location.href = path); // could not fetch it: go there instead
  unmountDemos(sheetScroll);
  sheetScroll.innerHTML = page.html;
  sheetScroll.scrollTop = 0;
  mountDemos(sheetScroll);
  showSheet();
  if (push) history.pushState({ component: path }, "", path);
  document.title = page.title;
  markRail(sheetScroll.querySelector<HTMLElement>("[data-component]")?.dataset.component ?? null);
  sheet.querySelector<HTMLElement>("[data-sheet-panel]")?.focus({ preventScroll: true });
}

function closeComponent(push: boolean) {
  if (!sheet || sheet.hidden) return;
  sheet.hidden = true;
  sheet.dataset.state = "closed";
  html.style.overflow = "";
  if (sheetScroll) {
    unmountDemos(sheetScroll);
    sheetScroll.replaceChildren();
  }
  if (push) history.pushState({}, "", "/components/");
  document.title = COMPONENTS_TITLE;
  markRail(null);
}

if (sheet) {
  if (!sheet.hidden) html.style.overflow = "hidden";
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target as HTMLElement;
    const link = target.closest<HTMLAnchorElement>("a[data-component-link]");
    if (link && COMPONENT_PATH.test(link.pathname)) {
      event.preventDefault();
      drawer?.removeAttribute("open");
      if (link.pathname !== location.pathname) openComponent(link.pathname, true);
      return;
    }
    if (target.closest("[data-sheet-close], [data-sheet-backdrop]")) {
      event.preventDefault();
      drawer?.removeAttribute("open");
      if (sheet.hidden) scrollTo({ top: 0 });
      else closeComponent(true);
    }
  });
  // Escape closes the slide-over, unless a popup is open (a demo's menu, dialog or select, the
  // search): that one closes first. Caught before Zag's own handler, while it is still open.
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Escape" || sheet.hidden || drawer?.open) return;
      if (!document.querySelector('[data-scope][data-part="content"][data-state="open"]')) closeComponent(true);
    },
    { capture: true },
  );
  addEventListener("popstate", () => {
    if (COMPONENT_PATH.test(location.pathname)) openComponent(location.pathname, false);
    else closeComponent(false);
  });
  // Hovering a link starts fetching its page, so it opens without a wait.
  document.addEventListener("pointerover", (event) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>("a[data-component-link]");
    if (link && COMPONENT_PATH.test(link.pathname)) fetchPage(link.pathname);
  });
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
