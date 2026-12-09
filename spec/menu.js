// Menu: a floating card of actions under its trigger.
export const name = "menu";

export const classes = {
  positioner: "z-50",
  content: "min-w-48 rounded-2xl border border-foreground/10 bg-background p-1.5 shadow-xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
  item: "flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 outline-none select-none data-highlighted:bg-foreground/5 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  shortcut: "ms-auto ps-4 text-xs opacity-50",
  separator: "my-1.5 border-foreground/10",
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
