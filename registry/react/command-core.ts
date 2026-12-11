// Written by npm run sync from registry/core/command.ts: change it there.
// The command palette's list logic, the same in every stack: which items match what was
// typed, how they group, which show (in the picked group, or each group's first few), and
// where the highlight moves.
export type CommandItem = {
  value: string;
  label: string;
  group?: string;
  /** Said after the name, quieter (a role, a category). */
  description?: string;
  /** Said at the end of the row (a shortcut, a path). */
  hint?: string;
  /** A picture in the row's square (a person, a product). */
  image?: string;
  keywords?: string[];
  disabled?: boolean;
};

/** Every word typed appears in the item's label, description, hint or keywords (any case, any order). */
export function commandMatches(item: CommandItem, query: string): boolean {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const text = [item.label, item.description ?? "", item.hint ?? "", ...(item.keywords ?? [])].join(" ").toLowerCase();
  return words.every((w) => text.includes(w));
}

/** Items in their groups, in the order the groups first appear; each keeps its index. */
export function commandGroups<T extends CommandItem>(items: T[]): { label: string; items: { item: T; index: number }[] }[] {
  const out: { label: string; items: { item: T; index: number }[] }[] = [];
  items.forEach((item, index) => {
    const label = item.group ?? "";
    let group = out.find((g) => g.label === label);
    if (!group) out.push((group = { label, items: [] }));
    group.items.push({ item, index });
  });
  return out;
}

/** Which items show: they match, they are in the picked group (when one is), and without a
 *  picked group each group shows its first `limit` (0 for all). `more` counts, per group,
 *  the matches left out, for its "See all". */
export function commandView(items: CommandItem[], query: string, group: string | null, limit = 0): { shown: boolean[]; more: Record<string, number> } {
  const seen: Record<string, number> = {};
  const more: Record<string, number> = {};
  const shown = items.map((item) => {
    const g = item.group ?? "";
    if ((group !== null && g !== group) || !commandMatches(item, query)) return false;
    seen[g] = (seen[g] ?? 0) + 1;
    if (group === null && limit > 0 && seen[g] > limit) {
      more[g] = (more[g] ?? 0) + 1;
      return false;
    }
    return true;
  });
  return { shown, more };
}

/** The index the highlight lands on: from `from`, the next (dir 1) or previous (dir -1)
 *  item that is shown and not disabled, wrapping around; -1 when there is none. With
 *  from = -1 and dir 1 it is the first. Items go in display order (as grouped). */
export function commandStep(order: number[], shown: (index: number) => boolean, from: number, dir: 1 | -1): number {
  const usable = order.filter(shown);
  if (!usable.length) return -1;
  const at = usable.indexOf(from);
  if (at === -1) return dir === 1 ? usable[0] : usable[usable.length - 1];
  return usable[(at + dir + usable.length) % usable.length];
}
