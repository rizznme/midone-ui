// Pagination: pages of a long list, with the current one raised.
import { focus } from "./_parts.js";

export const name = "pagination";

const item = `inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-control px-3 text-sm ${focus} hover:bg-accent`;
export const classes = {
  root: "flex flex-wrap items-center gap-1",
  // The current page is raised, like the picked tab.
  item: `${item} data-selected:border data-selected:border-border data-selected:bg-card data-selected:font-medium data-selected:shadow-control`,
  step: `${item} gap-1 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:bg-transparent [&>svg]:size-4 rtl:[&>svg]:-scale-x-100`,
  ellipsis: "inline-flex h-9 min-w-9 items-center justify-center text-sm text-muted-foreground",
};

export const combinations = () => [];

export const snippets = (c) => `<!-- pagination: the buttons are written for you from these, page by page -->
<nav data-midone="pagination" data-count="120" data-page-size="10" data-default-page="1" class="${c.root}"></nav>`;
