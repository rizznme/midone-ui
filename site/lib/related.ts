// What a component's page adds for an agent and for a reader looking around: notes for AI (how to add
// it, adjust it, use it in plain HTML; its keys are already handled) and related pieces (the others in
// its group, and the free blocks built from it).
import { GROUPS, blockEntries, label, type Entry } from "./catalog";
import { GUIDANCE } from "./guidance";

export function notesForAi(entry: Entry): string[] {
  const g = GUIDANCE[entry.name];
  return [
    `Add it with \`npx midone-ui add ${entry.name}\` and import it from the folder MIDONE.md names; don't write your own ${entry.label.toLowerCase()}.`,
    "To adjust one where it is used, pass classes (className or class): they win over the built-in ones. Colors, corners and shadows come from midone.css tokens, never raw values.",
    `In plain HTML (Laravel Blade, Django): ${entry.usage.vanilla}`,
    ...(g?.keys?.length ? ["Its keys and focus are handled already (see Keyboard): don't add key handlers of your own."] : []),
  ];
}

export function related(entry: Entry) {
  const group = GROUPS.find((g) => g.names.includes(entry.name));
  const components = (group?.names ?? []).filter((n) => n !== entry.name).slice(0, 6).map((n) => ({ href: `/docs/${n}/`, label: label(n) }));
  const blocks = blockEntries().filter((b) => b.uses.includes(entry.name)).slice(0, 4).map((b) => ({ href: `/blocks/${b.name}/`, label: b.title }));
  return { components, blocks };
}
