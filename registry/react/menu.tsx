import * as zag from "@zag-js/menu";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId, useState, type ReactNode } from "react";
import { cn } from "./cn";

// @midone-classes menu (written by npm run sync from spec/menu.js: change them there)
const classes = {
  positioner: "z-50",
  content: "min-w-48 p-1.5 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  item: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
  shortcut: "ms-auto ps-4 text-xs text-muted-foreground",
  icon: "flex size-4 shrink-0 items-center justify-center text-muted-foreground [&>svg]:size-4",
  header: "mb-1.5 border-b border-border px-2.5 pt-1.5 pb-2.5",
  separator: "my-1.5 border-border",
  check: "flex size-4 shrink-0 items-center justify-center rounded-[5px] border border-input bg-card text-primary-foreground in-data-[state=checked]:border-primary in-data-[state=checked]:bg-primary [&_svg]:size-3",
} as const;
// @end

/** icon: drawn before the label, e.g. icon: <User />. */
export type MenuItem = { value: string; label: string; shortcut?: string; icon?: ReactNode; disabled?: boolean; type?: "checkbox" } | { type: "separator" };
export type MenuProps = {
  items: MenuItem[];
  /** The button that opens it: trigger={(props) => <Button {...props}>Actions</Button>} */
  trigger: (props: Record<string, unknown>) => ReactNode;
  onSelect?: (value: string) => void;
  /** Sits above the items, ruled off from them: who is signed in, say. */
  header?: ReactNode;
  /** The ticked checkbox items (their values), and what to do when that changes. */
  checked?: string[];
  defaultChecked?: string[];
  onCheckedChange?: (values: string[]) => void;
  className?: string;
};

/** <Menu items={[{ value: "edit", label: "Edit" }, { type: "separator" }, { value: "delete", label: "Delete" }]} trigger={(props) => <Button {...props}>Actions</Button>} onSelect={run} /> */
export function Menu({ items, trigger, onSelect, header, checked, defaultChecked = [], onCheckedChange, className }: MenuProps) {
  const [own, setOwn] = useState(defaultChecked);
  const ticked = checked ?? own;
  const tick = (value: string, on: boolean) => {
    const next = on ? [...ticked, value] : ticked.filter((v) => v !== value);
    setOwn(next);
    onCheckedChange?.(next);
  };
  const service = useMachine(zag.machine, { id: useId(), positioning: { strategy: "fixed" }, onSelect: (details) => onSelect?.(details.value) });
  const api = zag.connect(service, normalizeProps);
  return (
    <>
      {trigger(api.getTriggerProps())}
      <div {...api.getPositionerProps()} className={classes.positioner}>
        <div {...api.getContentProps()} data-midone="menu" className={cn(classes.content, className)}>
          {header && <div className={classes.header}>{header}</div>}
          {items.map((item, i) =>
            item.type === "separator" ? (
              <hr key={i} {...api.getSeparatorProps()} className={classes.separator} />
            ) : item.type === "checkbox" ? (
              <div key={item.value} {...api.getOptionItemProps({ type: "checkbox", value: item.value, disabled: item.disabled, closeOnSelect: false, checked: ticked.includes(item.value), onCheckedChange: (on) => tick(item.value, on) })} className={classes.item}>
                <span className={classes.check}>
                  <span {...api.getItemIndicatorProps({ value: item.value, checked: ticked.includes(item.value) })}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg></span>
                </span>
                {item.label}
              </div>
            ) : (
              <div key={item.value} {...api.getItemProps({ value: item.value, disabled: item.disabled })} className={classes.item}>
                {item.icon && <span className={classes.icon}>{item.icon}</span>}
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
