// Context Menu: Menu's list, opened by a right click (or a long press on a phone) on an area,
// at the pointer. The area keeps the phone's own long-press callout away, so the menu is the
// one that shows.
import { classes as menu } from "./menu.js";

export const name = "context-menu";

export const classes = {
  trigger: "[-webkit-touch-callout:none]",
};

export const combinations = () => [];

export const snippets = (c) => `<!-- context-menu: the area is data-midone-part="trigger"; the list is written like menu.html's -->
<div data-midone="context-menu">
  <div data-midone-part="trigger" class="${c.trigger} flex h-40 items-center justify-center rounded-box border border-dashed border-border text-muted-foreground">Right click here</div>
  <div data-midone-part="positioner" class="${menu.positioner}">
    <div data-midone-part="content" class="${menu.content}">
      <div data-midone-part="item" data-value="open" class="${menu.item}">Open <span class="${menu.shortcut}">⌘O</span></div>
      <div data-midone-part="item" data-value="rename" class="${menu.item}">Rename</div>
      <hr data-midone-part="separator" class="${menu.separator}" />
      <div data-midone-part="item" data-value="delete" class="${menu.item}">Delete</div>
    </div>
  </div>
</div>`;
