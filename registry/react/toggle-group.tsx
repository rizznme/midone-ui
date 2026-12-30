import * as zag from "@zag-js/toggle-group";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId, type ReactNode } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes toggle-group (written by npm run sync from spec/toggle-group.js: change them there)
const classes = {
  root: "inline-flex items-center gap-0.5 rounded-control bg-muted p-0.5 data-disabled:opacity-50",
  item: "inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-item font-medium whitespace-nowrap text-muted-foreground outline-none transition-[color,background-color,box-shadow] duration-150 ease-out hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring data-[state=on]:bg-card data-[state=on]:text-foreground data-[state=on]:shadow-control disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-3.5 [&_svg]:shrink-0",
  size: {
    sm: "h-6 px-2 text-xs",
    md: "h-7 px-3 text-sm",
    lg: "h-8 px-3.5 text-sm",
  },
} as const;
// @end

export type ToggleItem = { value: string; label: ReactNode; disabled?: boolean; "aria-label"?: string };
export type ToggleGroupProps = {
  items: ToggleItem[];
  size?: keyof typeof classes.size;
  value?: string[];
  defaultValue?: string[];
  /** Several can be pressed at once; otherwise one, and it stays pressed. */
  multiple?: boolean;
  disabled?: boolean;
  onValueChange?: (value: string[]) => void;
  /** Its name for screen readers. */
  "aria-label"?: string;
  className?: string;
};

/** <ToggleGroup aria-label="View" items={[{ value: "list", label: "List" }, { value: "grid", label: "Grid" }]} defaultValue={["list"]} onValueChange={([v]) => setView(v)} /> */
export function ToggleGroup({ items, size = "md", value, defaultValue, multiple, disabled, onValueChange, "aria-label": ariaLabel, className }: ToggleGroupProps) {
  const service = useMachine(zag.machine, {
    id: useId(), dir: useDir(),
    value,
    defaultValue,
    multiple,
    disabled,
    // One at a time: the pressed one stays pressed, as a choice of view should.
    deselectable: !!multiple,
    onValueChange: (d) => onValueChange?.(d.value),
  });
  const api = zag.connect(service, normalizeProps);
  return (
    <div {...api.getRootProps()} data-midone="toggle-group" aria-label={ariaLabel} className={cn(classes.root, className)}>
      {items.map((item) => (
        <button key={item.value} {...api.getItemProps({ value: item.value, disabled: item.disabled })} aria-label={item["aria-label"]} className={cn(classes.item, classes.size[size])}>
          {item.label}
        </button>
      ))}
    </div>
  );
}
