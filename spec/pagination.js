// Pagination: pages of a long list, with the current one raised.
export const name = "pagination";

const item = "inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-xl px-3 text-sm outline-none hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-foreground/15";
export const classes = {
  root: "flex flex-wrap items-center gap-1",
  item: `${item} data-selected:border data-selected:border-foreground/10 data-selected:bg-background data-selected:font-medium data-selected:shadow-md/5`,
  step: `${item} gap-1 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:bg-transparent [&>svg]:size-4`,
  ellipsis: "inline-flex h-9 min-w-9 items-center justify-center text-sm opacity-60",
};

export const combinations = () => [];

export const snippets = (c) => `<!-- pagination: the buttons are written for you from these, page by page -->
<nav data-midone="pagination" data-count="120" data-page-size="10" data-default-page="1" class="${c.root}"></nav>`;
