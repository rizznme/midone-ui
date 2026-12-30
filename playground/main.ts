// Builds a row per component with a cell per stack, then lets each stack fill its cells.
import "./style.css";
import { COMPONENTS, STACKS } from "./components";
import { mountReact } from "./demos/react";
import { mountVue } from "./demos/vue";
import { mountSvelte } from "./demos/svelte";
import { mountVanilla } from "./demos/vanilla";

const main = document.getElementById("components")!;
for (const name of COMPONENTS) {
  const section = document.createElement("section");
  section.innerHTML = `<h2 class="text-base font-medium mb-4 capitalize">${name}</h2>
    <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">${STACKS.map(
      (s) => `<div class="flex flex-col gap-3"><span class="text-xs text-muted-foreground uppercase tracking-widest">${s}</span><div id="${name}-${s}" data-stack="${s}" data-component="${name}"></div></div>`,
    ).join("")}</div>`;
  main.appendChild(section);
}
mountReact(); mountVue(); mountSvelte(); mountVanilla();
document.getElementById("theme")!.onclick = () => document.documentElement.classList.toggle("dark");
