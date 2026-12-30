import * as zag from "@zag-js/accordion";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId, type ReactNode } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes accordion (written by npm run sync from spec/accordion.js: change them there)
const classes = {
  root: {
    default: "flex flex-col",
    boxed: "flex flex-col gap-3",
  },
  item: {
    default: "border-b border-border last:border-b-transparent",
    boxed: "rounded-box border border-border bg-card bg-linear-to-b from-transparent to-accent shadow-box px-4",
  },
  trigger: "flex w-full cursor-pointer items-center gap-2 rounded-item py-4 text-start font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring hover:underline data-disabled:cursor-not-allowed data-disabled:opacity-50",
  indicator: "ms-auto flex text-muted-foreground transition-[rotate] duration-200 ease-out [&>svg]:size-4 data-[state=open]:rotate-180",
  content: "overflow-hidden pb-4 text-muted-foreground [interpolate-size:allow-keywords] transition-[height,opacity,padding-bottom,display] duration-250 ease-out transition-discrete starting:h-0 starting:pb-0 starting:opacity-0 data-[state=closed]:h-0 data-[state=closed]:pb-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-200",
} as const;
// @end

export type AccordionItem = { value: string; title: ReactNode; content: ReactNode; disabled?: boolean };
export type AccordionProps = {
  items: AccordionItem[];
  variant?: "default" | "boxed";
  /** Several open at once. */
  multiple?: boolean;
  /** The open one can be closed again (always true with multiple). */
  collapsible?: boolean;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  className?: string;
};

/** <Accordion items={[{ value: "shipping", title: "How long does shipping take?", content: "Two to four days." }]} collapsible /> */
export function Accordion({ items, variant = "default", multiple, collapsible = true, value, defaultValue, onValueChange, className }: AccordionProps) {
  const service = useMachine(zag.machine, { id: useId(), dir: useDir(), multiple, collapsible, value, defaultValue, onValueChange: (d) => onValueChange?.(d.value) });
  const api = zag.connect(service, normalizeProps);
  return (
    <div {...api.getRootProps()} data-midone="accordion" className={cn(classes.root[variant], className)}>
      {items.map((item) => (
        <div key={item.value} {...api.getItemProps({ value: item.value, disabled: item.disabled })} className={classes.item[variant]}>
          <button {...api.getItemTriggerProps({ value: item.value, disabled: item.disabled })} className={classes.trigger}>
            {item.title}
            <span {...api.getItemIndicatorProps({ value: item.value, disabled: item.disabled })} className={classes.indicator}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
            </span>
          </button>
          <div {...api.getItemContentProps({ value: item.value, disabled: item.disabled })} className={classes.content}>{item.content}</div>
        </div>
      ))}
    </div>
  );
}
