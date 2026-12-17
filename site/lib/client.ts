// What every page does in the browser: light or dark, the stack you read and see the
// components in, copy buttons, and the live demos.
import { initCommand } from "../../registry/vanilla/command.js";
import { initRibbon } from "./ribbon";
import { initScrollArea } from "../../registry/vanilla/scroll-area.js";

initRibbon();

// The docs menu scrolls in a Scroll Area, opened at the page you are on.
document.querySelectorAll<HTMLElement>("[data-docs-menu]").forEach((menu) => {
  initScrollArea(menu);
  const viewport = menu.querySelector<HTMLElement>('[data-midone-part="viewport"]');
  const active = menu.querySelector<HTMLElement>("a.bg-accent");
  if (viewport && active) viewport.scrollTop = Math.max(0, active.offsetTop - viewport.clientHeight / 3);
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

const live = [...document.querySelectorAll<HTMLElement>("[data-live-demo]")].map((el) => {
  let stop: (() => void) | null = null;
  let shown = "";
  const show = async (stack: Stack) => {
    shown = stack;
    const mount = await loaders[stack]();
    if (shown !== stack) return; // picked another while this one loaded
    stop?.();
    const box = document.createElement("div");
    el.replaceChildren(box);
    stop = mount(el.dataset.liveDemo!, box);
  };
  return { el, show };
});
for (const demo of live) demo.show((demo.el.dataset.fixedStack ?? html.dataset.stack ?? "react") as Stack);

// The top bar's search (⌘K): picking an entry opens its page.
document.querySelectorAll<HTMLElement>("[data-site-search]").forEach((el) => initCommand(el, { onSelect: (value: string) => (location.href = value) }));

// The phone menu closes when you click anywhere else.
document.addEventListener("click", (event) => {
  const menu = document.querySelector<HTMLDetailsElement>("[data-site-menu]");
  if (menu?.open && !menu.contains(event.target as Node)) menu.open = false;
});

// The top bar knows when the sheet is passing under it, so the fade under the bar is only drawn
// over the frame (see Header.astro).
const bar = document.querySelector<HTMLElement>("[data-top-bar]");
const sheet = document.querySelector<HTMLElement>("[data-sheet]");
if (bar && sheet) {
  const mark = () => {
    const edge = bar.getBoundingClientRect().bottom;
    const { top, bottom } = sheet.getBoundingClientRect();
    bar.toggleAttribute("data-over-sheet", top <= edge && bottom > edge);
  };
  addEventListener("scroll", mark, { passive: true });
  addEventListener("resize", mark);
  mark();
}
