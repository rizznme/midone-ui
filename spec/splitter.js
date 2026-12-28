// Splitter: panels side by side (or stacked) with a hairline between them that can be dragged,
// or moved with the arrow keys once focused. The line lights in the primary color while it moves;
// a small grip on it says it can.
export const name = "splitter";

export const classes = {
  root: "flex size-full min-h-0 min-w-0 data-[orientation=vertical]:flex-col",
  panel: "relative min-h-0 min-w-0 overflow-hidden",
  handle: "group/handle relative z-10 flex shrink-0 items-center justify-center bg-border outline-none data-[orientation=horizontal]:w-px data-[orientation=horizontal]:cursor-col-resize data-[orientation=vertical]:h-px data-[orientation=vertical]:cursor-row-resize after:absolute data-[orientation=horizontal]:after:inset-y-0 data-[orientation=horizontal]:after:-inset-x-1.5 data-[orientation=vertical]:after:inset-x-0 data-[orientation=vertical]:after:-inset-y-1.5 data-dragging:bg-primary focus-visible:bg-primary",
  grip: "flex h-5 w-3 items-center justify-center rounded-item border border-border bg-card text-muted-foreground shadow-control group-data-[orientation=vertical]/handle:rotate-90 [&>svg]:size-2.5",
};

export const combinations = () => [];

const GRIP = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/></svg>`;

export const snippets = (c) => `<!-- splitter: panels (data-id, and optionally data-size, data-min-size, data-max-size: a number is a
     percent, or 240px / 16rem) with a handle between each two; data-orientation="vertical" stacks them -->
<div data-midone="splitter" class="${c.root} h-64 rounded-box border border-border">
  <div data-midone-part="panel" data-id="list" data-size="30" data-min-size="20" class="${c.panel}">List</div>
  <div data-midone-part="resize-trigger" class="${c.handle}"><div class="${c.grip}">${GRIP}</div></div>
  <div data-midone-part="panel" data-id="detail" class="${c.panel}">Detail</div>
</div>`;
