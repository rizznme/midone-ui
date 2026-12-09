// Command: a search pill that opens (also with ⌘K / Ctrl K) a palette: a field, then
// matching items in groups, picked with the arrow keys and Enter or a click. The palette
// goes to the end of <body> (portal), so a parent with a backdrop blur or a transform
// cannot hold its fixed backdrop inside itself.
import { item, overlay, popup } from "./_parts.js";

export const name = "command";

export const classes = {
  trigger: "flex h-9 cursor-pointer items-center gap-2.5 rounded-full border border-border bg-card px-3.5 text-sm text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
  layer: "contents",
  backdrop: overlay,
  positioner: "fixed inset-0 z-70 flex items-start justify-center px-4 pt-[12vh]",
  content: `w-full max-w-lg overflow-hidden ${popup}`,
  title: "sr-only",
  search: "flex items-center gap-2.5 border-b border-border px-4 text-muted-foreground [&>svg]:size-4 [&>svg]:shrink-0",
  input: "h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground",
  list: "max-h-80 scroll-py-1.5 overflow-y-auto p-1.5",
  groupLabel: "px-2.5 pt-2 pb-1 text-xs font-medium text-muted-foreground",
  item,
  hint: "ms-auto truncate ps-4 text-xs text-muted-foreground",
  empty: "px-2.5 py-8 text-center text-muted-foreground",
};

export const combinations = () => [];

const SEARCH = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/></svg>';

export const snippets = (c) => `<!-- command: items are data-midone-part="item" with a data-value (and data-disabled to turn one off);
     a group is a data-midone-part="group" whose first child is its label. initCommand(el, { onSelect }) -->
<div data-midone="command">
  <button data-midone-part="trigger" type="button" aria-label="Search" class="${c.trigger}">${SEARCH}<span>⌘K</span></button>
  <div data-midone-part="layer" class="${c.layer}">
  <div data-midone-part="backdrop" class="${c.backdrop}"></div>
  <div data-midone-part="positioner" class="${c.positioner}">
    <div data-midone-part="content" class="${c.content}">
      <h2 data-midone-part="title" class="${c.title}">Search</h2>
      <div class="${c.search}">${SEARCH}<input data-midone-part="input" type="text" placeholder="Search..." class="${c.input}" /></div>
      <div data-midone-part="list" class="${c.list}">
        <div data-midone-part="group">
          <div class="${c.groupLabel}">Pages</div>
          <div data-midone-part="item" data-value="/orders" class="${c.item}">Orders<span class="${c.hint}">/orders</span></div>
          <div data-midone-part="item" data-value="/products" class="${c.item}">Products<span class="${c.hint}">/products</span></div>
        </div>
        <div data-midone-part="empty" class="${c.empty}">Nothing found.</div>
      </div>
    </div>
  </div>
  </div>
</div>`;
