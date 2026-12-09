// What every page does in the browser: light or dark, the stack you read and see the
// components in, copy buttons, and the live demos.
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
  const panel = document.querySelector<HTMLElement>("[data-color-panel]");
  if (panel) {
    const toggle = target.closest("[data-color-toggle]");
    const color = target.closest<HTMLElement>("[data-set-color]")?.dataset.setColor;
    if (color) {
      if (color === "default") delete html.dataset.theme;
      else html.dataset.theme = color;
      save("midone-color", color);
      markColor();
    }
    const open = Boolean(toggle) && panel.hidden;
    if (open || !target.closest("[data-color-picker]") || color) {
      panel.hidden = !open;
      document.querySelector("[data-color-toggle]")?.setAttribute("aria-expanded", String(open));
    }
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

function markColor() {
  const current = html.dataset.theme ?? "default";
  document.querySelectorAll<HTMLElement>("[data-set-color]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.setColor === current)));
}
markColor();
document.addEventListener("keydown", (event) => {
  const panel = document.querySelector<HTMLElement>("[data-color-panel]");
  if (event.key === "Escape" && panel && !panel.hidden) panel.hidden = true;
});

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
