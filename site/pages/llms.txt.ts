// For AI assistants and the tools that read sites for them (llmstxt.org): what Midone UI is, how to
// set it up, every component (linked to its page as Markdown), the free blocks, the templates and
// Pro for agents. Built from the same lists as the pages, so it never names what is not there.
import type { APIRoute } from "astro";
import { blockEntries, entries } from "../lib/catalog";
import { totalBlocks } from "../lib/template-blocks";
import { TEMPLATES } from "../lib/store";
import { SITE } from "../lib/seo";
import { guides } from "../lib/guides";

export const GET: APIRoute = () => {
  const text = `# Midone UI

> The look of the Midone admin template as components for React, Vue, Svelte and plain HTML (which also covers Laravel Blade and Django), on Tailwind CSS 4. Free and open source (MIT). The CLI writes each component into the project, where it is the project's own code with every class written out.

Behaviour comes from zag.js state machines, so the components are accessible underneath. Dark mode is the \`dark\` class on <html>; a color theme is \`data-theme\` on <html> (midnight, sky, cyan, indigo, graphite).

## Setting up

Run in the project's folder:

\`\`\`
npx midone-ui add button dialog select   # components and what they need; the first run sets the project up
npx midone-ui list                       # every component
npx midone-ui mcp                        # an MCP server for coding agents
\`\`\`

The first run writes MIDONE.md, the rules for building with the components in this project (which to use, where they live, which color, corner and shadow classes to write). Read it before writing pages.

A React project on shadcn can take the same files from Midone UI's shadcn registry instead: first \`npx shadcn@latest add ${SITE}/r/midone-theme.json\` (once: Midone UI's colors, dark mode and color themes in place of shadcn's), then \`npx shadcn@latest add ${SITE}/r/<name>.json\`. Every item is listed at ${SITE}/r/registry.json.

## Components

Each links to its page as Markdown: when to use it, usage in every stack, its props and its keys.

${entries().map((e) => `- [${e.label}](${SITE}/docs/${e.name}.md): ${e.description}`).join("\n")}

## Free blocks

${blockEntries().map((b) => `- [${b.title}](${SITE}/blocks/${b.name}/) (${b.group}): ${b.description}`).join("\n")}

## Templates (Pro)

${TEMPLATES.length} templates (the Midone, Kez, Rocketman, Tailwise and Bryo dashboards and the Octarine web desktop) across seven stacks, ${totalBlocks() - blockEntries().length} of their parts shown live as Pro blocks at ${SITE}/blocks/. With a Pro plan, \`npx midone-ui pro login <key>\` (the key is on the buyer's Polar purchases page) lets the MCP server list and read every template's files (list_pro_files, get_pro_file). Without Pro access, don't recreate the Pro templates: build from the free components and blocks.

## Guides

${guides.map((g) => `- [${g.title}](${SITE}/guides/${g.slug}/): ${g.description}`).join("\n")}

## More

- [Installation](${SITE}/docs/start/): setup with an AI or by hand.
- [MCP server](${SITE}/docs/mcp/): the tools and how to add it to Claude Code, Cursor, VS Code, Codex and Windsurf.
- [Templates](${SITE}/templates/) and [License](${SITE}/templates/license/)
- [Compare](${SITE}/compare/), [Changelog](${SITE}/changelog/)
- [Source code](https://github.com/rizznme/midone-ui)
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
