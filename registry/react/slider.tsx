import * as zag from "@zag-js/slider";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes slider (written by npm run sync from spec/slider.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-3 data-disabled:opacity-50",
  head: "flex items-center justify-between text-xs",
  label: "font-medium",
  valueText: "text-muted-foreground tabular-nums",
  control: "relative flex h-4 items-center",
  track: "relative h-1 w-full overflow-hidden rounded-full bg-muted",
  range: "absolute h-full rounded-full bg-primary",
  thumb: "size-3.5 cursor-grab rounded-full border-2 border-primary bg-card shadow-control outline-none transition-[scale,box-shadow] duration-150 ease-out hover:scale-110 data-dragging:scale-125 data-dragging:cursor-grabbing data-focus-visible:ring-3 data-focus-visible:ring-ring",
} as const;
// @end

type Value = number | number[];
export type SliderProps<V extends Value> = {
  label?: string;
  /** A number for one thumb, two numbers for a range. */
  value?: V;
  defaultValue?: V;
  min?: number;
  max?: number;
  step?: number;
  showValue?: boolean;
  name?: string;
  disabled?: boolean;
  onValueChange?: (value: V) => void;
  className?: string;
};

const list = (v?: Value) => (v === undefined ? undefined : Array.isArray(v) ? v : [v]);

/** <Slider label="Volume" defaultValue={40} /> · <Slider label="Price" defaultValue={[20, 80]} /> */
export function Slider<V extends Value = number>({ label, value, defaultValue, min = 0, max = 100, step = 1, showValue = true, name, disabled, onValueChange, className }: SliderProps<V>) {
  const single = !Array.isArray(value ?? defaultValue);
  const service = useMachine(zag.machine, {
    id: useId(), dir: useDir(),
    value: list(value),
    defaultValue: list(defaultValue) ?? [min],
    min,
    max,
    step,
    name,
    disabled,
    onValueChange: (d) => onValueChange?.((single ? d.value[0] : d.value) as V),
  });
  const api = zag.connect(service, normalizeProps);
  return (
    <div {...api.getRootProps()} data-midone="slider" className={cn(classes.root, className)}>
      {(label || showValue) && (
        <div className={classes.head}>
          {label && <label {...api.getLabelProps()} className={classes.label}>{label}</label>}
          {showValue && <output {...api.getValueTextProps()} className={classes.valueText}>{api.value.join("–")}</output>}
        </div>
      )}
      <div {...api.getControlProps()} className={classes.control}>
        <div {...api.getTrackProps()} className={classes.track}><div {...api.getRangeProps()} className={classes.range} /></div>
        {api.value.map((_, index) => (
          <div key={index} {...api.getThumbProps({ index })} className={classes.thumb}><input {...api.getHiddenInputProps({ index })} /></div>
        ))}
      </div>
    </div>
  );
}
