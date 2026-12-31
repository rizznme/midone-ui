import * as zag from "@zag-js/checkbox";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes checkbox (written by npm run sync from spec/checkbox.js: change them there)
const classes = {
  checkbox: {
    root: "inline-flex items-center gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
    control: "relative flex shrink-0 items-center justify-center border border-input bg-card shadow-control transition-[color,background-color,border-color,box-shadow,scale] duration-150 ease-out active:scale-90 data-focus-visible:ring-3 data-focus-visible:ring-ring size-4 rounded-[calc(var(--radius-item)-2px)] data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground",
    indicator: "flex size-3 [&>svg]:size-3 [&>svg]:stroke-3 transition-[scale,opacity] duration-200 ease-spring starting:scale-50 starting:opacity-0",
    label: "select-none",
  },
  radio: {
    root: "flex flex-col gap-2.5 data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:gap-x-5 [&>[data-part=label]]:basis-full",
    label: "mb-0.5 font-medium",
    item: "inline-flex items-start gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
    control: "relative flex shrink-0 items-center justify-center border border-input bg-card shadow-control transition-[color,background-color,border-color,box-shadow,scale] duration-150 ease-out active:scale-90 data-focus-visible:ring-3 data-focus-visible:ring-ring mt-0.5 size-4 rounded-full before:size-2 before:scale-0 before:rounded-full before:bg-primary before:opacity-0 before:transition-[opacity,scale] before:duration-200 before:ease-spring data-[state=checked]:border-primary data-[state=checked]:before:scale-100 data-[state=checked]:before:opacity-100",
    text: "select-none",
    description: "mt-0.5 block text-xs text-muted-foreground",
  },
} as const;
// @end

export type CheckboxProps = {
  id?: string;
  label?: string;
  checked?: boolean | "indeterminate";
  defaultChecked?: boolean | "indeterminate";
  disabled?: boolean;
  name?: string;
  value?: string;
  onCheckedChange?: (checked: boolean | "indeterminate") => void;
  /** Its name for screen readers when there is no label, as Vue passes it on to the root. */
  "aria-label"?: string;
  className?: string;
};

/** <Checkbox label="Accept the terms" onCheckedChange={(checked) => ...} /> */
export function Checkbox({ id, label, checked, defaultChecked, disabled, name, value, onCheckedChange, "aria-label": ariaLabel, className }: CheckboxProps) {
  const service = useMachine(zag.machine, {
    id: useId(), dir: useDir(),
    checked,
    defaultChecked,
    disabled,
    name,
    value,
    onCheckedChange: (details) => onCheckedChange?.(details.checked),
  });
  const api = zag.connect(service, normalizeProps);
  return (
    <label {...api.getRootProps()} id={id} data-midone="checkbox" aria-label={ariaLabel} className={cn(classes.checkbox.root, className)}>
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
