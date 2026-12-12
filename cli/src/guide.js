// MIDONE.md: what whoever builds on this project next (most likely an AI) needs to use
// the components the way they were meant, written for the stack and the components
// that are actually in the project.

/** The import path from src/ to a file in `dir`. */
const example = (dir, file) => `./${dir.replace(/^src\//, "")}${file ? "/" + file : ""}`;

const STACK_NOTES = {
  react: (dir) => `They live in \`${dir}\`. Import them by path, e.g. from \`src/App.tsx\`: \`import { Button } from "${example(dir, "button")}"\`.`,
  vue: (dir) =>
    `They live in \`${dir}\`. Import them by path, e.g. from \`src/App.vue\`: \`import Button from "${example(dir, "Button.vue")}"\`. Several Vue apps on one page (islands in Blade, say) need \`app.config.idPrefix\` set differently on each, or their components' ids clash.`,
  // SvelteKit 2 reaches src/lib as $lib; SvelteKit 3 dropped it for package.json's "#lib" import.
  svelte: (dir, lib = "$lib") => `They live in \`${dir}\`. Import them by path, e.g. \`import Button from "${dir.startsWith("src/lib/") ? `${lib}/` + dir.slice(8) : example(dir, "")}/Button.svelte"\`.`.replace("//Button", "/Button"),
  vanilla: (dir) =>
    `They live in \`${dir}\`. Each has a \`<name>.html\` with the markup to copy into a page (Blade, Django template or HTML) and, for those that do something, a \`<name>.js\` that starts them: \`initDialog(el)\` for each \`[data-midone="dialog"]\`. The scripts import \`@zag-js\` packages, so the page's JavaScript is built with Vite (Laravel's default) or another bundler.`,
};

export function guide({ stack, kind, dir, lib, installed, index }) {
  const rows = index.components.filter((c) => installed.includes(c.name));
  const rest = index.components.filter((c) => !installed.includes(c.name)).map((c) => `\`${c.name}\``);
  return `# Midone UI

This ${kind} project uses Midone UI. Read this before adding or changing any interface.
Written by \`npx midone-ui\`; run \`npx midone-ui guide\` to write it again.

## Rules

- Use these components for everything they cover. Don't write your own button, field,
  dialog, dropdown or tabs, and don't add another component library.
- ${STACK_NOTES[stack](dir, lib)}
- The components are yours to change: their classes are written out in each file.
  To adjust one where it is used, pass classes (\`class\`/\`className\`), they win over the built-in ones.
- Colors come from \`midone.css\`, never as raw values or opacities of your own:
  - \`bg-primary text-primary-foreground\` (also \`secondary\`, \`success\`, \`danger\`, \`pending\`, \`warning\`).
    What is on, checked or picked is primary.
  - \`bg-background\` for the page, \`bg-card\` for cards and fields, \`bg-popover\` for popups.
  - \`text-foreground\`, and \`text-muted-foreground\` for quieter text and icons.
  - \`border-border\` for lines, \`border-input\` for the edges of fields and controls.
  - \`bg-accent\` on hover, \`bg-muted\` for quiet fills, \`ring-ring\` for focus.
- Corners: \`rounded-item\` inside popups, \`rounded-control\` for buttons and fields, \`rounded-box\`
  for cards and popups. Shadows: \`shadow-control\`, \`shadow-box\`, \`shadow-popup\`. Disabled is \`opacity-50\`.
- Dark mode is the \`dark\` class on \`<html>\`. A color theme is \`data-theme\` on \`<html>\`:
  \`midnight\`, \`sky\`, \`cyan\`, \`indigo\` or \`graphite\`.

## Components here

${rows.map((c) => `### ${c.name}\n\n${c.description[0].toUpperCase() + c.description.slice(1)}.\n\n\`\`\`${stack === "vanilla" ? "text" : stack === "react" ? "tsx" : stack}\n${c.usage[stack]}\n\`\`\``).join("\n\n")}

## Commands

\`\`\`bash
npx midone-ui add <name>    # add a component (and what it needs)
npx midone-ui list          # every component
\`\`\`
${rest.length ? `\nNot added yet, but available: ${rest.join(", ")}.\n` : ""}`;
}
