import * as zag from "@zag-js/menu";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId, type ReactNode } from "react";
import { cn } from "./cn";

// @midone-classes menu (written by npm run sync from spec/menu.js: change them there)
const classes = {
  positioner: "z-50",
  content: "min-w-48 rounded-2xl border border-foreground/10 bg-background p-1.5 shadow-xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
  item: "flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-1.5 outline-none select-none data-highlighted:bg-foreground/5 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  shortcut: "ms-auto ps-4 text-xs opacity-50",
  separator: "my-1.5 border-foreground/10",
} as const;
// @end

export type MenuItem = { value: string; label: string; shortcut?: string; disabled?: boolean } | { type: "separator" };
export type MenuProps = {
  items: MenuItem[];
  /** The button that opens it: trigger={(props) => <Button {...props}>Actions</Button>} */
  trigger: (props: Record<string, unknown>) => ReactNode;
  onSelect?: (value: string) => void;
  className?: string;
};

/** <Menu items={[{ value: "edit", label: "Edit" }, { type: "separator" }, { value: "delete", label: "Delete" }]} trigger={(props) => <Button {...props}>Actions</Button>} onSelect={run} /> */
export function Menu({ items, trigger, onSelect, className }: MenuProps) {
  const service = useMachine(zag.machine, { id: useId(), onSelect: (details) => onSelect?.(details.value) });
  const api = zag.connect(service, normalizeProps);
  return (
    <>
      {trigger(api.getTriggerProps())}
      <div {...api.getPositionerProps()} className={classes.positioner}>
        <div {...api.getContentProps()} data-midone="menu" className={cn(classes.content, className)}>
          {items.map((item, i) =>
            "type" in item ? (
              <hr key={i} {...api.getSeparatorProps()} className={classes.separator} />
            ) : (
              <div key={item.value} {...api.getItemProps({ value: item.value, disabled: item.disabled })} className={classes.item}>
                {item.label}
                {item.shortcut && <span className={classes.shortcut}>{item.shortcut}</span>}
              </div>
            ),
          )}
        </div>
      </div>
    </>
  );
}
