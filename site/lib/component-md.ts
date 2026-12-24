// A component's page as Markdown, for an AI tool or anyone who would rather read text: what it is,
// when to use it and when not, how to add it, its usage in each stack, its props (read from the
// React source) and its keys. Served at /docs/<name>.md and copied by the page's Copy page button.
import { STACKS, type Entry } from "./catalog";
import { GUIDANCE } from "./guidance";
import { componentApi, type ComponentApi } from "./props";
import { SITE } from "./seo";
import { notesForAi, related } from "./related";
import { RESPONSIVE } from "./responsive";

/** The props of every component in its React files. */
export const apisOf = (entry: Entry): ComponentApi[] => entry.files.react.filter((f) => f.path.endsWith(".tsx")).flatMap((f) => componentApi(f.code));

const cell = (s: string) => s.replace(/\|/g, "\\|").replace(/\n/g, " ");

export function componentMarkdown(entry: Entry): string {
  const g = GUIDANCE[entry.name];
  const out = [`# ${entry.label}`, "", entry.description, "", `Live demo and source: ${SITE}/docs/${entry.name}/`, ""];
  if (g) {
    out.push("## When to use", "", ...g.use.map((t) => `- ${t}`), "");
    if (g.avoid.length) out.push("## When not to use", "", ...g.avoid.map((t) => `- ${t}`), "");
  }
  out.push("## Install", "", "```sh", `npx midone-ui add ${entry.name}`, "```", "");
  out.push("## Usage", "");
  for (const s of STACKS) out.push(`### ${s.label}`, "", "```" + ({ react: "tsx", vue: "vue", svelte: "svelte", vanilla: "text" } as const)[s.id], entry.usage[s.id], "```", "");
  const apis = apisOf(entry);
  if (apis.length) {
    out.push("## API reference", "", "From the React version.", "");
    for (const api of apis) {
      out.push(`### ${api.name}`, "");
      if (api.props.length) {
        out.push("| Prop | Type | Default | Description |", "| --- | --- | --- | --- |");
        for (const p of api.props) out.push(`| ${p.name}${p.required ? " (required)" : ""} | \`${cell(p.type)}\` | ${p.default ? `\`${cell(p.default)}\`` : "-"} | ${cell(p.doc ?? "")} |`);
        out.push("");
      }
      if (api.rest) out.push(`Also takes every attribute of \`<${api.rest}>\`.`, "");
    }
  }
  if (g?.keys?.length) out.push("## Keyboard", "", "| Key | Does |", "| --- | --- |", ...g.keys.map(([k, d]) => `| ${k} | ${d} |`), "");
  if (RESPONSIVE[entry.name]?.length) out.push("## Responsive behavior", "", ...RESPONSIVE[entry.name].map((t) => `- ${t}`), "");
  out.push("## Notes for AI", "", ...notesForAi(entry).map((t) => `- ${t}`), "");
  const near = related(entry);
  if (near.components.length || near.blocks.length) out.push("## Related", "", ...[...near.components, ...near.blocks].map((r) => `- [${r.label}](${SITE}${r.href})`), "");
  return out.join("\n").trim() + "\n";
}
