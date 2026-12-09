import * as zag from "@zag-js/checkbox";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId } from "react";
import { cn } from "./cn";

// @midone-classes checkbox (written by npm run sync from spec/checkbox.js: change them there)
const classes = {
  checkbox: {
    root: "inline-flex items-center gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
    control: "relative flex shrink-0 items-center justify-center border border-foreground/15 bg-background shadow-md/5 transition dark:border-foreground/25 data-focus-visible:ring-3 data-focus-visible:ring-foreground/15 size-4 rounded-md data-[state=checked]:border-foreground/40 data-[state=indeterminate]:border-foreground/40",
    indicator: "flex size-3 [&>svg]:size-3 [&>svg]:stroke-3",
    label: "select-none",
  },
  radio: {
    root: "flex flex-col gap-2.5 data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-x-5 [&>[data-part=label]]:basis-full",
    label: "mb-0.5 font-medium",
    item: "inline-flex items-center gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
    control: "relative flex shrink-0 items-center justify-center border border-foreground/15 bg-background shadow-md/5 transition dark:border-foreground/25 data-focus-visible:ring-3 data-focus-visible:ring-foreground/15 size-4 rounded-full before:size-2 before:rounded-full before:bg-foreground before:opacity-0 before:transition data-[state=checked]:border-foreground/40 data-[state=checked]:before:opacity-100",
    text: "select-none",
  },
} as const;
// @end

export type CheckboxProps = {
  label?: string;
  checked?: boolean | "indeterminate";
  defaultChecked?: boolean | "indeterminate";
  disabled?: boolean;
  name?: string;
  value?: string;
  onCheckedChange?: (checked: boolean | "indeterminate") => void;
  className?: string;
};

/** <Checkbox label="Accept the terms" onCheckedChange={(checked) => ...} /> */
export function Checkbox({ label, checked, defaultChecked, disabled, name, value, onCheckedChange, className }: CheckboxProps) {
  const service = useMachine(zag.machine, {
    id: useId(),
    checked,
    defaultChecked,
    disabled,
    name,
    value,
    onCheckedChange: (details) => onCheckedChange?.(details.checked),
  });
  const api = zag.connect(service, normalizeProps);
  return (
    <label {...api.getRootProps()} data-midone="checkbox" className={cn(classes.checkbox.root, className)}>
      <input {...api.getHiddenInputProps()} />
      <span {...api.getControlProps()} className={classes.checkbox.control}>
        <span {...api.getIndicatorProps()} className={classes.checkbox.indicator}>
          {api.indeterminate ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
          )}
        </span>
      </span>
      {label && <span {...api.getLabelProps()} className={classes.checkbox.label}>{label}</span>}
    </label>
  );
}
