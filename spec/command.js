// Command: a search pill that opens (also with ⌘K / Ctrl K) a palette: a field with an esc
// key to close it, then, when asked for, a chip per group to search in one group only; then
// matching items in groups, picked with the arrow keys and Enter or a click. An item can
// carry a picture or an icon, and a line after its name. With a limit, each group shows its
// first few and a "See all" that narrows to it. The palette goes to the end of <body>
// (portal), so a parent with a backdrop blur or a transform cannot hold its fixed backdrop.
// A label puts words in the pill ("Quick search..."), between the icon and the shortcut.
import { overlay, popup, holder } from "./_parts.js";

export const name = "command";

export const classes = {
  trigger: "relative flex h-9 cursor-pointer items-center gap-2.5 rounded-full border border-border bg-card px-3.5 text-sm text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
  triggerLabel: "me-auto",
  layer: "contents",
  backdrop: overlay,
  positioner: `fixed inset-0 z-70 flex items-start justify-center px-4 pt-[10vh] ${holder} duration-150`,
  content: `w-full max-w-2xl overflow-hidden ${popup}`,
  title: "sr-only",
  search: "flex items-center gap-3 px-5 text-muted-foreground [&>svg]:size-[1.125rem] [&>svg]:shrink-0",
  input: "h-14 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground",
  close: "flex h-6 shrink-0 cursor-pointer items-center rounded-md border border-border px-1.5 text-xs text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring",
  filters: "flex flex-wrap gap-2 border-t border-dashed border-border px-5 py-3.5",
  filter: "flex h-8 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-3.5 text-sm text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring data-selected:border-primary/30 data-selected:bg-primary/8 data-selected:text-primary [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:stroke-[1.5]",
  list: "max-h-[min(60vh,34rem)] scroll-py-2 overflow-y-auto border-t border-dashed border-border",
  group: "border-dashed border-border px-3 py-3 [[role=group]:not([hidden])~&]:border-t",
  groupHead: "flex items-center justify-between gap-3 px-2.5 pb-2",
  groupLabel: "text-xs tracking-wider text-muted-foreground uppercase",
  seeAll: "cursor-pointer text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:underline",
  item: "flex cursor-pointer items-center gap-3 rounded-item px-2.5 py-2 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
  media: "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-control border border-border bg-muted text-muted-foreground [&>img]:size-full [&>img]:object-cover [&>svg]:size-4 [&>svg]:stroke-[1.5]",
  text: "flex min-w-0 flex-1 items-baseline gap-2",
  label: "shrink-0 text-sm text-foreground",
  description: "truncate text-sm text-muted-foreground",
  hint: "ms-auto shrink-0 ps-4 text-xs text-muted-foreground",
  empty: "px-2.5 py-10 text-center text-muted-foreground",
};

export const combinations = () => [];

const SEARCH = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>';

export const snippets = (c) => `<!-- command: a group is a data-midone-part="group" with its label in data-midone-part="group-label"
     (and, with a limit, a data-midone-part="see-all"); items are data-midone-part="item" with a
     data-value (data-keywords adds words that find it, data-disabled turns it off). The filters
     row is optional: one data-midone-part="filter" per group, its data-value the group's label.
     initCommand(el, { onSelect, limit: 3 }) -->
<div data-midone="command">
  <button data-midone-part="trigger" type="button" aria-keyshortcuts="Meta+K Control+K" class="${c.trigger}">${SEARCH}<span class="sr-only">Search</span><span aria-hidden="true">⌘K</span></button>
  <div data-midone-part="layer" class="${c.layer}">
  <div data-midone-part="backdrop" class="${c.backdrop}"></div>
  <div data-midone-part="positioner" class="${c.positioner}">
    <div data-midone-part="content" class="${c.content}">
      <h2 data-midone-part="title" class="${c.title}">Search</h2>
      <div class="${c.search}">${SEARCH}<input data-midone-part="input" type="text" placeholder="Search..." class="${c.input}" /><button data-midone-part="close" type="button" aria-label="Close" class="${c.close}">esc</button></div>
      <div data-midone-part="filters" role="group" aria-label="Search in" class="${c.filters}">
        <button data-midone-part="filter" data-value="Pages" type="button" aria-pressed="false" class="${c.filter}">Pages</button>
        <button data-midone-part="filter" data-value="People" type="button" aria-pressed="false" class="${c.filter}">People</button>
      </div>
      <div data-midone-part="list" class="${c.list}">
        <div data-midone-part="group" class="${c.group}">
          <div class="${c.groupHead}"><span data-midone-part="group-label" class="${c.groupLabel}">Pages</span><button data-midone-part="see-all" type="button" tabindex="-1" class="${c.seeAll}">See all</button></div>
          <div data-midone-part="item" data-value="/orders" class="${c.item}"><span class="${c.text}"><span data-midone-part="label" class="${c.label}">Orders</span><span data-midone-part="description" class="${c.description}">Every order today</span></span><span data-midone-part="hint" class="${c.hint}">/orders</span></div>
        </div>
        <div data-midone-part="group" class="${c.group}">
          <div class="${c.groupHead}"><span data-midone-part="group-label" class="${c.groupLabel}">People</span><button data-midone-part="see-all" type="button" tabindex="-1" class="${c.seeAll}">See all</button></div>
          <div data-midone-part="item" data-value="rina" class="${c.item}"><span class="${c.media}"><img src="/rina.jpg" alt="" /></span><span class="${c.text}"><span data-midone-part="label" class="${c.label}">Rina Putri</span><span data-midone-part="description" class="${c.description}">Manager</span></span></div>
        </div>
        <div data-midone-part="empty" class="${c.empty}">Nothing found.</div>
      </div>
    </div>
  </div>
  </div>
</div>`;
