// Menu: a floating card of actions under its trigger.
import { item, popup } from "./_parts.js";

export const name = "menu";

export const classes = {
  positioner: "z-50",
  content: `min-w-48 p-1.5 ${popup}`,
  item,
  shortcut: "ms-auto ps-4 text-xs text-muted-foreground",
  separator: "my-1.5 border-border",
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
    </div>
  </div>
</div>`;
