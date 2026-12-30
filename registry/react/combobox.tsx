import * as zag from "@zag-js/combobox";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId, useMemo, useState } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes combobox (written by npm run sync from spec/combobox.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-2",
  label: "font-medium",
  control: "relative",
  input: "flex w-full min-w-0 rounded-control border border-input bg-card px-3 shadow-control transition-[box-shadow,border-color] duration-150 ease-out outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring aria-invalid:border-danger aria-invalid:ring-danger/20 disabled:cursor-not-allowed disabled:opacity-50 file:me-3 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground pe-10",
  size: {
    sm: "h-8 text-xs",
    md: "h-9 text-sm",
    lg: "h-10 text-base",
    xl: "h-12 text-lg",
  },
  trigger: "absolute inset-y-0 end-1.5 my-auto size-7 flex cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4 [&>svg]:transition-[rotate] [&>svg]:duration-200 [&>svg]:ease-out data-[state=open]:[&>svg]:rotate-180",
  positioner: "z-50",
  content: "max-h-72 min-w-(--reference-width) overflow-y-auto p-1.5 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  item: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
  itemText: "flex-1",
  itemIndicator: "flex text-primary [&>svg]:size-3.5",
  empty: "px-2.5 py-1.5 text-muted-foreground",
} as const;
// @end

export type ComboboxItem = { value: string; label: string; disabled?: boolean };
export type ComboboxProps = {
  items: ComboboxItem[];
  label?: string;
  placeholder?: string;
  value?: string | null;
  defaultValue?: string | null;
  /** The form field name; the value (not the label) is sent. */
  name?: string;
  size?: keyof typeof classes.size;
  empty?: string;
  onValueChange?: (value: string | null) => void;
  className?: string;
};

const match = (items: ComboboxItem[], text: string) => items.filter((i) => i.label.toLowerCase().includes(text.trim().toLowerCase()));

/** <Combobox label="City" placeholder="Search a city" items={cities} onValueChange={setCity} name="city" /> */
export function Combobox({ items, label, placeholder, value, defaultValue, name, size = "md", empty = "Nothing matches.", onValueChange, className }: ComboboxProps) {
  const [shown, setShown] = useState(items);
  const collection = useMemo(() => zag.collection({ items: shown }), [shown]);
  const service = useMachine(zag.machine, {
    id: useId(), dir: useDir(),
    // Fixed, so a list opened inside a scrolling dialog or sheet isn't cut off by it.
    positioning: { strategy: "fixed" },
    collection,
    placeholder,
    value: value === undefined ? undefined : value === null ? [] : [value],
    defaultValue: defaultValue ? [defaultValue] : undefined,
    defaultInputValue: items.find((i) => i.value === (value ?? defaultValue))?.label,
    openOnClick: true,
    onOpenChange: () => setShown(items),
    onInputValueChange: (d) => setShown(d.reason === "input-change" ? match(items, d.inputValue) : items),
    onValueChange: (d) => onValueChange?.(d.value[0] ?? null),
  });
  const api = zag.connect(service, normalizeProps);
  return (
    <div {...api.getRootProps()} data-midone="combobox" className={cn(classes.root, className)}>
      {label && <label {...api.getLabelProps()} className={classes.label}>{label}</label>}
      <div {...api.getControlProps()} className={classes.control}>
        <input {...api.getInputProps()} className={cn(classes.input, classes.size[size])} />
        <button {...api.getTriggerProps()} className={classes.trigger}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
        </button>
      </div>
      <div {...api.getPositionerProps()} className={classes.positioner}>
        <div {...api.getContentProps()} className={classes.content}>
          {shown.length === 0 && <div className={classes.empty}>{empty}</div>}
          {shown.map((item) => (
            <div key={item.value} {...api.getItemProps({ item })} className={classes.item}>
              <span {...api.getItemTextProps({ item })} className={classes.itemText}>{item.label}</span>
              <span {...api.getItemIndicatorProps({ item })} className={classes.itemIndicator}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
              </span>
            </div>
          ))}
        </div>
      </div>
      {name && <input type="hidden" name={name} value={api.value[0] ?? ""} />}
    </div>
  );
}
