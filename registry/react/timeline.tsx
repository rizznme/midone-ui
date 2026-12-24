import type { ReactNode } from "react";
import { cn } from "./cn";

// @midone-classes timeline (written by npm run sync from spec/timeline.js: change them there)
const classes = {
  list: "grid",
  item: "group grid grid-cols-[0.75rem_minmax(0,1fr)] gap-x-4",
  marker: "flex flex-col items-center",
  dot: "mt-1.5 size-2.5 shrink-0 rounded-full ring-4",
  variant: {
    primary: "bg-primary ring-primary/15",
    secondary: "bg-secondary ring-secondary/15",
    success: "bg-success ring-success/15",
    danger: "bg-danger ring-danger/15",
    pending: "bg-pending ring-pending/15",
    warning: "bg-warning ring-warning/15",
  },
  line: "mt-2 w-px flex-1 bg-border group-last:hidden",
  body: "grid gap-0.5 pb-5 group-last:pb-0",
  title: "font-medium text-foreground",
  description: "text-[13px] text-muted-foreground",
  extra: "py-2 empty:hidden",
  time: "text-xs text-muted-foreground",
} as const;
// @end

export type TimelineEvent = { title: string; description?: string; time?: string; variant?: keyof typeof classes.variant };

/** <Timeline items={[{ title: "Payment failed", description: "Card declined", time: "Dec 3", variant: "danger" }, { title: "Subscription started", time: "May 3" }]} /> */
/** extra: what an item carries under its text (files, pictures), drawn for each item. */
export function Timeline({ items, extra, className }: { items: TimelineEvent[]; extra?: (item: TimelineEvent, index: number) => ReactNode; className?: string }) {
  return (
    <ol data-midone="timeline" className={cn(classes.list, className)}>
      {items.map((it, i) => (
        <li key={i} className={classes.item}>
          <span className={classes.marker} aria-hidden="true">
            <span className={cn(classes.dot, classes.variant[it.variant ?? "primary"])} />
            <span className={classes.line} />
          </span>
          <div className={classes.body}>
            <div className={classes.title}>{it.title}</div>
            {it.description && <div className={classes.description}>{it.description}</div>}
            {extra && <div className={classes.extra}>{extra(it, i)}</div>}
            {it.time && <div className={classes.time}>{it.time}</div>}
          </div>
        </li>
      ))}
    </ol>
  );
}
