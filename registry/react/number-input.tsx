import * as zag from "@zag-js/number-input";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes number-input (written by npm run sync from spec/number-input.js: change them there)
const classes = {
  root: "grid gap-1.5",
  label: "text-sm font-medium",
  control: "flex w-full items-stretch overflow-hidden rounded-control border border-input bg-card shadow-control transition-[box-shadow,border-color] duration-150 ease-out focus-within:ring-3 focus-within:ring-ring data-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:opacity-50",
  size: {
    sm: "h-8 text-xs",
    md: "h-9 text-sm",
    lg: "h-10 text-base",
  },
  input: "min-w-0 flex-1 bg-transparent px-3 text-center tabular-nums outline-none",
  decrement: "grid shrink-0 cursor-pointer place-items-center text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3.5 border-e border-input",
  increment: "grid shrink-0 cursor-pointer place-items-center text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3.5 border-s border-input",
  stepSize: {
    sm: "w-8",
    md: "w-9",
    lg: "w-10",
  },
} as const;
// @end

export type NumberInputProps = {
  /** The input's id, for a Field's htmlFor. */
  id?: string;
  label?: string;
  size?: keyof typeof classes.size;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  /** How it is written: { style: "currency", currency: "USD" }, { maximumFractionDigits: 0 }. */
  formatOptions?: Intl.NumberFormatOptions;
  disabled?: boolean;
  invalid?: boolean;
  name?: string;
  onValueChange?: (value: number) => void;
  /** Its name for screen readers when there is no label. */
  "aria-label"?: string;
  className?: string;
};

const text = (n?: number) => (n === undefined || Number.isNaN(n) ? undefined : String(n));

/** <NumberInput label="Seats" defaultValue={5} min={1} max={20} onValueChange={setSeats} /> */
export function NumberInput({ id, label, size = "md", value, defaultValue, min, max, step, formatOptions, disabled, invalid, name, onValueChange, "aria-label": ariaLabel, className }: NumberInputProps) {
  const service = useMachine(zag.machine, {
    id: useId(), dir: useDir(),
    // A Field's htmlFor names the input itself.
    ids: id ? { input: id } : undefined,
    value: text(value),
    defaultValue: text(defaultValue),
    min,
    max,
    step,
    formatOptions,
    disabled,
    invalid,
    name,
    onValueChange: (d) => onValueChange?.(d.valueAsNumber),
  });
  const api = zag.connect(service, normalizeProps);
  return (
    <div {...api.getRootProps()} data-midone="number-input" className={cn(classes.root, className)}>
      {label && <label {...api.getLabelProps()} className={classes.label}>{label}</label>}
      <div {...api.getControlProps()} className={cn(classes.control, classes.size[size])}>
        <button {...api.getDecrementTriggerProps()} className={cn(classes.decrement, classes.stepSize[size])}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14" /></svg>
        </button>
        <input {...api.getInputProps()} aria-label={label ? undefined : ariaLabel} className={classes.input} />
        <button {...api.getIncrementTriggerProps()} className={cn(classes.increment, classes.stepSize[size])}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
        </button>
      </div>
    </div>
  );
}
