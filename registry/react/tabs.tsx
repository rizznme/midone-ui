import * as zag from "@zag-js/tabs";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId, type ReactNode } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes tabs (written by npm run sync from spec/tabs.js: change them there)
const classes = {
  root: "flex flex-col gap-3",
  list: "relative isolate flex h-9 w-fit max-w-full items-center gap-0.5 overflow-x-auto rounded-control bg-muted/60 p-[3px] [scrollbar-width:none]",
  indicator: "-z-1 h-(--height) w-(--width) rounded-item bg-card shadow-control ring-1 ring-input transition-all duration-250 ease-out dark:bg-input",
  trigger: "relative h-full shrink-0 cursor-pointer rounded-item px-3 text-sm whitespace-nowrap font-medium text-muted-foreground outline-none hover:text-foreground data-selected:text-foreground data-focus-visible:ring-3 data-focus-visible:ring-ring data-disabled:cursor-not-allowed data-disabled:opacity-50",
  content: "outline-none transition-[opacity,translate] duration-200 ease-out starting:translate-y-1 starting:opacity-0",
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
    id: useId(), dir: useDir(),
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
