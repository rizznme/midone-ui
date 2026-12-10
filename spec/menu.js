// Menu: a floating card of actions under its trigger. Checkbox items stay open when
// ticked (a filter, columns to show), their box drawn like Checkbox's. An item can lead
// with an icon, and a header can sit above the items (who is signed in, say), ruled off
// from them.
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
    </div>
  </div>
</div>`;
