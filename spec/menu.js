// Menu: a floating card of actions under its trigger. Checkbox items stay open when
// ticked (a filter, columns to show), their box drawn like Checkbox's.
import { item, popup } from "./_parts.js";

export const name = "menu";

export const classes = {
  positioner: "z-50",
  content: `min-w-48 p-1.5 ${popup}`,
  item,
  shortcut: "ms-auto ps-4 text-xs text-muted-foreground",
  separator: "my-1.5 border-border",
  check: "flex size-4 shrink-0 items-center justify-center rounded-[5px] border border-input bg-card text-primary-foreground in-data-[state=checked]:border-primary in-data-[state=checked]:bg-primary [&_svg]:size-3",
};

export const combinations = () => [];

export const snippets = (c) => `<!-- menu: items are data-midone-part="item" with a data-value; data-disabled turns one off -->
<div data-midone="menu">
  <button data-midone-part="trigger" type="button">Actions</button>
  <div data-midone-part="positioner" class="${c.positioner}">
    <div data-midone-part="content" class="${c.content}">
      <div data-midone-part="item" data-value="edit" class="${c.item}">Edit <span class="${c.shortcut}">⌘E</span></div>
      <div data-midone-part="item" data-value="duplicate" class="${c.item}">Duplicate</div>
      <hr data-midone-part="separator" class="${c.separator}" />
      <div data-midone-part="item" data-value="delete" class="${c.item}">Delete</div>
      <hr data-midone-part="separator" class="${c.separator}" />
      <!-- a checkbox item: data-type="checkbox", data-checked when ticked -->
      <div data-midone-part="item" data-type="checkbox" data-value="archived" class="${c.item}"><span class="${c.check}"><span data-midone-part="indicator"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span></span>Show archived</div>
    </div>
  </div>
</div>`;
