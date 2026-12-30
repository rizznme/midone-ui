import * as zag from "@zag-js/pin-input";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes pin-input (written by npm run sync from spec/pin-input.js: change them there)
const classes = {
  root: "grid gap-1.5",
  label: "text-sm font-medium",
  control: "flex items-center gap-2",
  input: "rounded-control border border-input bg-card text-center font-medium tabular-nums shadow-control transition-[box-shadow,border-color] duration-150 ease-out outline-none placeholder:text-muted-foreground/60 focus-visible:ring-3 focus-visible:ring-ring data-complete:border-primary/60 data-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-50",
  size: {
    sm: "size-8 text-sm",
    md: "size-9 text-base",
    lg: "size-11 text-lg",
  },
} as const;
// @end

export type PinInputProps = {
  label?: string;
  /** How many boxes. */
  length?: number;
  size?: keyof typeof classes.size;
  value?: string;
  defaultValue?: string;
  /** "numeric" (the default) takes digits only. */
  type?: "numeric" | "alphanumeric" | "alphabetic";
  /** Dots in place of what was typed, as a password field. */
  mask?: boolean;
  /** Offers the code a phone receives by text (autocomplete="one-time-code"). */
  otp?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  name?: string;
  onValueChange?: (value: string) => void;
  /** Every box filled: the whole code. */
  onComplete?: (value: string) => void;
  className?: string;
};

const split = (s?: string) => (s === undefined ? undefined : s.split("").slice(0, 32));

/** <PinInput label="Sign-in code" length={6} otp onComplete={(code) => verify(code)} /> */
export function PinInput({ label, length = 6, size = "md", value, defaultValue, type = "numeric", mask, otp, disabled, invalid, name, onValueChange, onComplete, className }: PinInputProps) {
  const service = useMachine(zag.machine, {
    id: useId(), dir: useDir(),
    count: length,
    value: split(value),
    defaultValue: split(defaultValue),
    type,
    mask,
    otp,
    disabled,
    invalid,
    name,
    placeholder: "",
    onValueChange: (d) => onValueChange?.(d.valueAsString),
    onValueComplete: (d) => onComplete?.(d.valueAsString),
  });
  const api = zag.connect(service, normalizeProps);
  return (
    <div {...api.getRootProps()} data-midone="pin-input" className={cn(classes.root, className)}>
      {label && <label {...api.getLabelProps()} className={classes.label}>{label}</label>}
      <div {...api.getControlProps()} className={classes.control}>
        {api.items.map((index) => (
          <input key={index} {...api.getInputProps({ index })} className={cn(classes.input, classes.size[size])} />
        ))}
      </div>
      <input {...api.getHiddenInputProps()} />
    </div>
  );
}
