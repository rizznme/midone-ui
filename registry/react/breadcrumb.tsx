import * as zag from "@zag-js/menu";
import { normalizeProps, useMachine } from "@zag-js/react";
import { Fragment, useId, type MouseEvent } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes breadcrumb (written by npm run sync from spec/breadcrumb.js: change them there)
const classes = {
  list: "flex flex-wrap items-center gap-1.5 text-muted-foreground",
  item: "inline-flex items-center",
  link: "rounded-item transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring hover:text-foreground",
  current: "font-medium text-foreground",
  separator: "flex [&>svg]:size-3.5 rtl:[&>svg]:-scale-x-100",
  more: "flex h-6 cursor-pointer items-center rounded-item px-1 transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent hover:text-foreground data-[state=open]:bg-accent data-[state=open]:text-foreground [&>svg]:size-4",
  positioner: "z-50",
  content: "min-w-40 p-1.5 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  menuItem: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
} as const;
// @end

export type BreadcrumbItem = { label: string; href?: string };

/**
 * <Breadcrumb items={[{ label: "Store", href: "/" }, { label: "Products", href: "/products" }, { label: "Inventory" }]} />
 * With max, a longer trail keeps its first step and its last max - 1; the ones between fold
 * into "..." that opens them as a menu of links: <Breadcrumb items={trail} max={3} />
 * With a router, navigate opens every link through it: navigate={(href) => router.push(href)}
 */
export function Breadcrumb({ items, max, navigate, className }: { items: BreadcrumbItem[]; max?: number; navigate?: (href: string) => void; className?: string }) {
  const fold = max !== undefined && max >= 2 && items.length > max;
  const hidden = fold ? items.slice(1, items.length - (max - 1)) : [];
  const shown = fold ? [items[0], null, ...items.slice(items.length - (max - 1))] : items;
  const service = useMachine(zag.machine, { id: useId(), dir: useDir(), ...(navigate && { navigate: (d: { node: HTMLAnchorElement }) => navigate(d.node.getAttribute("href")!) }) });
  // A plain click goes through navigate; one meant for a new tab stays the browser's.
  const follow = (event: MouseEvent, href?: string) => {
    if (!navigate || !href || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(href);
  };
  const api = zag.connect(service, normalizeProps);
  return (
    <nav data-midone="breadcrumb" aria-label="Breadcrumb">
      <ol className={cn(classes.list, className)}>
        {shown.map((item, i) => (
          <Fragment key={i}>
            {i > 0 && (
              <li role="presentation" aria-hidden="true" className={classes.separator}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
              </li>
            )}
            <li className={classes.item}>
              {item === null ? (
                <>
                  <button {...api.getTriggerProps()} aria-label="Show the hidden steps" className={classes.more}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></svg>
                  </button>
                  <div {...api.getPositionerProps()} className={classes.positioner}>
                    <div {...api.getContentProps()} className={classes.content}>
                      {hidden.map((h, j) => (
                        <a key={j} {...api.getItemProps({ value: h.href ?? String(j) })} href={h.href} onClick={(e) => follow(e, h.href)} className={classes.menuItem}>{h.label}</a>
                      ))}
                    </div>
                  </div>
                </>
              ) : i === shown.length - 1 || !item.href ? (
                <span aria-current={i === shown.length - 1 ? "page" : undefined} className={i === shown.length - 1 ? classes.current : undefined}>{item.label}</span>
              ) : (
                <a href={item.href} onClick={(e) => follow(e, item.href)} className={classes.link}>{item.label}</a>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
