import * as zag from "@zag-js/tabs";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId, type ReactNode } from "react";
import { cn } from "./cn";

// @midone-classes tabs (written by npm run sync from spec/tabs.js: change them there)
const classes = {
  root: "flex flex-col gap-2.5",
  list: "relative isolate flex w-fit gap-1 rounded-2xl border border-foreground/10 bg-foreground/5 p-1 backdrop-blur-lg dark:bg-background/10",
  indicator: "-z-1 h-(--height) w-(--width) rounded-xl bg-background shadow-md transition-all duration-200 dark:bg-foreground/10",
  trigger: "relative h-9 cursor-pointer rounded-xl px-5 text-sm font-medium opacity-80 outline-none hover:bg-foreground/5 data-selected:opacity-100 data-selected:hover:bg-transparent data-focus-visible:ring-3 data-focus-visible:ring-foreground/15 data-disabled:cursor-not-allowed data-disabled:opacity-40",
  content: "outline-none",
} as const;
// @end

export type TabItem = { value: string; label: string; disabled?: boolean; content: ReactNode };
export type TabsProps = {
  items: TabItem[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  className?: string;
};

/** <Tabs defaultValue="overview" items={[{ value: "overview", label: "Overview", content: <Overview /> }, ...]} /> */
export function Tabs({ items, value, defaultValue, onValueChange, className }: TabsProps) {
  const service = useMachine(zag.machine, {
    id: useId(),
    value,
    defaultValue: defaultValue ?? items[0]?.value,
    onValueChange: (details) => onValueChange?.(details.value),
  });
  const api = zag.connect(service, normalizeProps);
  return (
    <div {...api.getRootProps()} data-midone="tabs" className={cn(classes.root, className)}>
      <div {...api.getListProps()} className={classes.list}>
        {items.map((item) => (
          <button key={item.value} {...api.getTriggerProps({ value: item.value, disabled: item.disabled })} className={classes.trigger}>{item.label}</button>
        ))}
        <div {...api.getIndicatorProps()} className={classes.indicator} />
      </div>
      {items.map((item) => (
        <div key={item.value} {...api.getContentProps({ value: item.value })} className={classes.content}>{item.content}</div>
      ))}
    </div>
  );
}
