import { Fragment } from "react";
import { cn } from "./cn";

// @midone-classes breadcrumb (written by npm run sync from spec/breadcrumb.js: change them there)
const classes = {
  list: "flex flex-wrap items-center gap-1.5 text-foreground/70",
  item: "inline-flex items-center",
  link: "rounded-md outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-foreground/15",
  current: "font-medium text-foreground",
  separator: "flex opacity-60 [&>svg]:size-3.5",
} as const;
// @end

export type BreadcrumbItem = { label: string; href?: string };

/** <Breadcrumb items={[{ label: "Store", href: "/" }, { label: "Products", href: "/products" }, { label: "Inventory" }]} /> */
export function Breadcrumb({ items, className }: { items: BreadcrumbItem[]; className?: string }) {
  return (
    <nav data-midone="breadcrumb" aria-label="Breadcrumb">
      <ol className={cn(classes.list, className)}>
        {items.map((item, i) => (
          <Fragment key={i}>
            {i > 0 && (
              <li role="presentation" aria-hidden="true" className={classes.separator}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
              </li>
            )}
            <li className={classes.item}>
              {i === items.length - 1 || !item.href ? (
                <span aria-current={i === items.length - 1 ? "page" : undefined} className={i === items.length - 1 ? classes.current : undefined}>{item.label}</span>
              ) : (
                <a href={item.href} className={classes.link}>{item.label}</a>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
