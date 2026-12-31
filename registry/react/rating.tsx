import * as zag from "@zag-js/rating-group";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes rating (written by npm run sync from spec/rating.js: change them there)
const classes = {
  root: "grid gap-1.5",
  label: "text-sm font-medium",
  control: "flex items-center gap-0.5",
  item: "group/star relative grid cursor-pointer place-items-center rounded-item text-foreground/15 outline-none transition-[scale] duration-150 ease-spring hover:scale-115 focus-visible:ring-3 focus-visible:ring-ring data-readonly:cursor-default data-readonly:hover:scale-100 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  size: {
    sm: "[&_svg]:size-4",
    md: "[&_svg]:size-5",
    lg: "[&_svg]:size-6",
  },
  star: "fill-current",
  lit: "absolute inset-0 m-auto fill-current text-warning opacity-0 transition-opacity duration-150 group-data-highlighted/star:opacity-100 group-data-half/star:[clip-path:inset(0_50%_0_0)] rtl:group-data-half/star:[clip-path:inset(0_0_0_50%)]",
} as const;
// @end

const STAR = "M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95z";

export type RatingProps = {
  label?: string;
  /** How many stars. */
  count?: number;
  size?: keyof typeof classes.size;
  value?: number;
  defaultValue?: number;
  allowHalf?: boolean;
  /** Shows a score without letting it change. */
  readOnly?: boolean;
  disabled?: boolean;
  name?: string;
  onValueChange?: (value: number) => void;
  /** Its name for screen readers when there is no label. */
  "aria-label"?: string;
  className?: string;
};

/** <Rating label="How was it?" defaultValue={4} onValueChange={save} />   <Rating value={4.5} allowHalf readOnly size="sm" /> */
export function Rating({ label, count = 5, size = "md", value, defaultValue, allowHalf, readOnly, disabled, name, onValueChange, "aria-label": ariaLabel, className }: RatingProps) {
  const service = useMachine(zag.machine, {
    id: useId(), dir: useDir(),
    count,
    value,
    defaultValue,
    allowHalf,
    readOnly,
    disabled,
    name,
    onValueChange: (d) => onValueChange?.(d.value),
  });
  const api = zag.connect(service, normalizeProps);
  return (
    <div {...api.getRootProps()} data-midone="rating" aria-label={ariaLabel} className={cn(classes.root, className)}>
      {label && <label {...api.getLabelProps()} className={classes.label}>{label}</label>}
      <div {...api.getControlProps()} className={classes.control}>
        {api.items.map((index) => (
          <span key={index} {...api.getItemProps({ index })} className={cn(classes.item, classes.size[size])}>
            <svg viewBox="0 0 24 24" aria-hidden="true" className={classes.star}><path d={STAR} /></svg>
            <svg viewBox="0 0 24 24" aria-hidden="true" className={classes.lit}><path d={STAR} /></svg>
          </span>
        ))}
      </div>
      <input {...api.getHiddenInputProps()} readOnly />
    </div>
  );
}
