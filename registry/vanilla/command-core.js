// Written by npm run sync from registry/core/command.ts: change it there.
/** Every word typed appears in the item's label, description, hint or keywords (any case, any order). */
export function commandMatches(item, query) {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length)
        return true;
    const text = [item.label, item.description ?? "", item.hint ?? "", ...(item.keywords ?? [])].join(" ").toLowerCase();
    return words.every((w) => text.includes(w));
}
/** Items in their groups, in the order the groups first appear; each keeps its index. */
export function commandGroups(items) {
    const out = [];
    items.forEach((item, index) => {
        const label = item.group ?? "";
        let group = out.find((g) => g.label === label);
        if (!group)
            out.push((group = { label, items: [] }));
        group.items.push({ item, index });
    });
    return out;
}
/** Which items show: they match, they are in the picked group (when one is), and without a
 *  picked group each group shows its first `limit` (0 for all). `more` counts, per group,
 *  the matches left out, for its "See all". */
export function commandView(items, query, group, limit = 0) {
    const seen = {};
    const more = {};
    const shown = items.map((item) => {
        const g = item.group ?? "";
        if ((group !== null && g !== group) || !commandMatches(item, query))
            return false;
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
export function commandStep(order, shown, from, dir) {
    const usable = order.filter(shown);
    if (!usable.length)
        return -1;
    const at = usable.indexOf(from);
    if (at === -1)
        return dir === 1 ? usable[0] : usable[usable.length - 1];
    return usable[(at + dir + usable.length) % usable.length];
}
