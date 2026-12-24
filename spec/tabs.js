// Tabs: a row of triggers on a soft track, with a lit pill that slides to the selected one.
export const name = "tabs";

export const classes = {
  root: "flex flex-col gap-3",
  // As tall as a button (h-9), so it sits level with the buttons and fields beside it.
  // A filled track; the picked tab is raised like a button on it. A fill, not an
  // outline: an outlined track around the pill's own edge reads as two nested outlines.
  // Too many tabs for a phone: the row scrolls sideways instead of wrapping its labels.
  list: "relative isolate flex h-9 w-fit max-w-full items-center gap-0.5 overflow-x-auto rounded-control bg-muted/60 p-[3px] [scrollbar-width:none]",
  indicator: "-z-1 h-(--height) w-(--width) rounded-item bg-card shadow-control ring-1 ring-input transition-all duration-250 ease-out dark:bg-input",
  trigger: "relative h-full shrink-0 cursor-pointer rounded-item px-3 text-sm whitespace-nowrap font-medium text-muted-foreground outline-none hover:text-foreground data-selected:text-foreground data-focus-visible:ring-3 data-focus-visible:ring-ring data-disabled:cursor-not-allowed data-disabled:opacity-50",
  // The picked panel settles in.
  content: "outline-none transition-[opacity,translate] duration-200 ease-out starting:translate-y-1 starting:opacity-0",
};

export const combinations = () => [];

export const snippets = (c) => `<!-- tabs: the nth trigger shows the nth content -->
<div data-midone="tabs" data-default-data-value="overview" class="${c.root}">
  <div data-midone-part="list" class="${c.list}">
    <button data-midone-part="trigger" data-value="overview" class="${c.trigger}">Overview</button>
    <button data-midone-part="trigger" data-value="orders" class="${c.trigger}">Orders</button>
    <button data-midone-part="trigger" data-value="settings" class="${c.trigger}">Settings</button>
    <div data-midone-part="indicator" class="${c.indicator}"></div>
  </div>
  <div data-midone-part="content" class="${c.content}">The overview.</div>
  <div data-midone-part="content" class="${c.content}">Every order.</div>
  <div data-midone-part="content" class="${c.content}">The settings.</div>
</div>`;
