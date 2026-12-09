// Tabs: a row of triggers on a soft track, with a lit pill that slides to the selected one.
export const name = "tabs";

export const classes = {
  root: "flex flex-col gap-3",
  // As tall as a button (h-9), so it sits level with the buttons and fields beside it.
  list: "relative isolate flex h-9 w-fit items-center gap-0.5 rounded-control border border-border bg-muted p-0.5",
  // The picked tab is raised, like the current page.
  indicator: "-z-1 h-(--height) w-(--width) rounded-item bg-card shadow-control transition-all duration-200 dark:bg-input",
  trigger: "relative h-full cursor-pointer rounded-item px-3 text-sm font-medium text-muted-foreground outline-none hover:text-foreground data-selected:text-foreground data-focus-visible:ring-3 data-focus-visible:ring-ring data-disabled:cursor-not-allowed data-disabled:opacity-50",
  content: "outline-none",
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
