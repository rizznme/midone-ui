// Menubar: a row of menus, as along the top of a desktop app. One opens on a click; while it is
// open the others open on hover, and the left and right arrows go along the bar. Each list is
// Menu's.
import { classes as menu } from "./menu.js";

export const name = "menubar";

export const classes = {
  root: "flex h-10 items-center gap-0.5",
  trigger: "flex h-8 cursor-default items-center rounded-control px-2.5 text-sm font-medium outline-none select-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring data-[state=open]:bg-accent",
};

export const combinations = () => [];

export const snippets = (c) => `<!-- menubar: one data-midone-part="menu" per menu, each a trigger and a list written like menu.html's -->
<div data-midone="menubar" class="${c.root}">
  <div data-midone-part="menu" class="contents">
    <button data-midone-part="trigger" type="button" class="${c.trigger}">File</button>
    <div data-midone-part="positioner" class="${menu.positioner}">
      <div data-midone-part="content" class="${menu.content}">
        <div data-midone-part="item" data-value="new" class="${menu.item}">New <span class="${menu.shortcut}">⌘N</span></div>
        <div data-midone-part="item" data-value="open" class="${menu.item}">Open… <span class="${menu.shortcut}">⌘O</span></div>
      </div>
    </div>
  </div>
  <div data-midone-part="menu" class="contents">
    <button data-midone-part="trigger" type="button" class="${c.trigger}">Edit</button>
    <div data-midone-part="positioner" class="${menu.positioner}">
      <div data-midone-part="content" class="${menu.content}">
        <div data-midone-part="item" data-value="undo" class="${menu.item}">Undo <span class="${menu.shortcut}">⌘Z</span></div>
        <div data-midone-part="item" data-value="redo" class="${menu.item}">Redo <span class="${menu.shortcut}">⇧⌘Z</span></div>
      </div>
    </div>
  </div>
</div>`;
