// Menu: a floating card of actions under its trigger. Checkbox items stay open when
// ticked (a filter, columns to show), their box drawn like Checkbox's; radio items pick one of
// a group (a sort order, an account), their circle drawn like Radio Group's. An item can lead
// with an icon, open a submenu beside it, and a label can head a group; a header can sit above
// the items (who is signed in, say), ruled off from them. Context Menu and Menubar draw the
// same list.
import { item, popup } from "./_parts.js";

export const name = "menu";

export const classes = {
  positioner: "z-50",
  content: `min-w-48 p-1.5 ${popup}`,
  item,
  shortcut: "ms-auto ps-4 text-xs text-muted-foreground",
  icon: "flex size-4 shrink-0 items-center justify-center text-muted-foreground [&>svg]:size-4",
  header: "mb-1.5 border-b border-border px-2.5 pt-1.5 pb-2.5",
  separator: "my-1.5 border-border",
  check: "flex size-4 shrink-0 items-center justify-center rounded-[5px] border border-input bg-card text-primary-foreground in-data-[state=checked]:border-primary in-data-[state=checked]:bg-primary [&_svg]:size-3",
  radio: "flex size-4 shrink-0 items-center justify-center rounded-full border border-input bg-card in-data-[state=checked]:border-primary in-data-[state=checked]:bg-primary",
  dot: "size-1.5 rounded-full bg-primary-foreground",
  label: "px-2.5 pt-1.5 pb-1 text-xs font-medium text-muted-foreground",
  // An item that opens a submenu stays lit while its submenu is open.
  subtrigger: `${item} data-[state=open]:bg-accent`,
  chevron: "ms-auto size-4 shrink-0 text-muted-foreground rtl:-scale-x-100",
};

export const combinations = () => [];

export const snippets = (c) => `<!-- menu: items are data-midone-part="item" with a data-value; data-disabled turns one off -->
<div data-midone="menu">
  <button data-midone-part="trigger" type="button">Actions</button>
  <div data-midone-part="positioner" class="${c.positioner}">
    <div data-midone-part="content" class="${c.content}">
      <!-- optional: a header above the items -->
      <div data-midone-part="header" class="${c.header}">Signed in as Rina</div>
      <!-- an icon leads an item from its own span -->
      <div data-midone-part="item" data-value="edit" class="${c.item}"><span class="${c.icon}"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></span>Edit <span class="${c.shortcut}">⌘E</span></div>
      <div data-midone-part="item" data-value="duplicate" class="${c.item}">Duplicate</div>
      <hr data-midone-part="separator" class="${c.separator}" />
      <div data-midone-part="item" data-value="delete" class="${c.item}">Delete</div>
      <hr data-midone-part="separator" class="${c.separator}" />
      <!-- a checkbox item: data-type="checkbox", data-checked when ticked -->
      <div data-midone-part="item" data-type="checkbox" data-value="archived" class="${c.item}"><span class="${c.check}"><span data-midone-part="indicator"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span></span>Show archived</div>
      <hr data-midone-part="separator" class="${c.separator}" />
      <!-- a label heads a group; radio items pick one of their data-name, data-checked the picked one -->
      <div data-midone-part="label" class="${c.label}">Sort by</div>
      <div data-midone-part="item" data-type="radio" data-name="sort" data-value="newest" data-checked class="${c.item}"><span class="${c.radio}"><span data-midone-part="indicator" class="${c.dot}"></span></span>Newest</div>
      <div data-midone-part="item" data-type="radio" data-name="sort" data-value="oldest" class="${c.item}"><span class="${c.radio}"><span data-midone-part="indicator" class="${c.dot}"></span></span>Oldest</div>
      <hr data-midone-part="separator" class="${c.separator}" />
      <!-- a submenu: an item with data-type="submenu", its own positioner and content right after it -->
      <div data-midone-part="item" data-type="submenu" data-value="move" class="${c.subtrigger}">Move to<svg class="${c.chevron}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></div>
      <div data-midone-part="positioner" class="${c.positioner}">
        <div data-midone-part="content" class="${c.content}">
          <div data-midone-part="item" data-value="inbox" class="${c.item}">Inbox</div>
          <div data-midone-part="item" data-value="archive" class="${c.item}">Archive</div>
        </div>
      </div>
    </div>
  </div>
</div>`;
