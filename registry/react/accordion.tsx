import * as zag from "@zag-js/accordion";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId, type ReactNode } from "react";
import { cn } from "./cn";

// @midone-classes accordion (written by npm run sync from spec/accordion.js: change them there)
const classes = {
  root: {
    default: "flex flex-col",
    boxed: "flex flex-col gap-3",
  },
  item: {
    default: "border-b border-foreground/10 last:border-b-transparent",
    boxed: "rounded-xl border border-foreground/10 bg-background bg-linear-to-b from-transparent to-foreground/3 px-4 shadow-md/5 dark:to-foreground/5",
  },
  trigger: "flex w-full cursor-pointer items-center gap-2 rounded-md py-4 text-start font-medium outline-none hover:underline focus-visible:ring-3 focus-visible:ring-foreground/15 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  indicator: "ms-auto flex opacity-70 transition [&>svg]:size-4 data-[state=open]:rotate-180",
  content: "pb-4 opacity-80 data-[state=open]:animate-in data-[state=open]:fade-in-0",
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
  const service = useMachine(zag.machine, { id: useId(), multiple, collapsible, value, defaultValue, onValueChange: (d) => onValueChange?.(d.value) });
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
