// Tabs: a row of triggers on a soft track, with a lit pill that slides to the selected one.
export const name = "tabs";

export const classes = {
  root: "flex flex-col gap-2.5",
  list: "relative isolate flex w-fit gap-1 rounded-2xl border border-foreground/10 bg-foreground/5 p-1 backdrop-blur-lg dark:bg-background/10",
  indicator: "-z-1 h-(--height) w-(--width) rounded-xl bg-background shadow-md transition-all duration-200 dark:bg-foreground/10",
  trigger: "relative h-9 cursor-pointer rounded-xl px-5 text-sm font-medium opacity-80 outline-none hover:bg-foreground/5 data-selected:opacity-100 data-selected:hover:bg-transparent data-focus-visible:ring-3 data-focus-visible:ring-foreground/15 data-disabled:cursor-not-allowed data-disabled:opacity-40",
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
