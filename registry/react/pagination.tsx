import * as zag from "@zag-js/pagination";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes pagination (written by npm run sync from spec/pagination.js: change them there)
const classes = {
  root: "flex flex-wrap items-center gap-1",
  item: "inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-control px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent data-selected:border data-selected:border-border data-selected:bg-card data-selected:font-medium data-selected:shadow-control",
  step: "inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-control px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent gap-1 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:bg-transparent [&>svg]:size-4 rtl:[&>svg]:-scale-x-100",
  ellipsis: "inline-flex h-9 min-w-9 items-center justify-center text-sm text-muted-foreground",
} as const;
// @end

export type PaginationProps = {
  /** How many items there are in all. */
  count: number;
  pageSize?: number;
  page?: number;
  defaultPage?: number;
  /** Pages shown on each side of the current one. */
  siblingCount?: number;
  onPageChange?: (page: number) => void;
  className?: string;
};

/** <Pagination count={120} pageSize={10} onPageChange={setPage} /> */
export function Pagination({ count, pageSize = 10, page, defaultPage = 1, siblingCount = 1, onPageChange, className }: PaginationProps) {
  const service = useMachine(zag.machine, { id: useId(), dir: useDir(), count, pageSize, page, defaultPage, siblingCount, onPageChange: (d) => onPageChange?.(d.page) });
  const api = zag.connect(service, normalizeProps);
  return (
    <nav {...api.getRootProps()} data-midone="pagination" className={cn(classes.root, className)}>
      <button {...api.getPrevTriggerProps()} className={classes.step}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
      </button>
      {api.pages.map((p, index) =>
        p.type === "page" ? (
          <button key={index} {...api.getItemProps(p)} className={classes.item}>{p.value}</button>
        ) : (
          <span key={index} {...api.getEllipsisProps({ index })} className={classes.ellipsis}>…</span>
        ),
      )}
      <button {...api.getNextTriggerProps()} className={classes.step}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
      </button>
    </nav>
  );
}
