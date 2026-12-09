import * as zag from "@zag-js/switch";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId } from "react";
import { cn } from "./cn";

// @midone-classes switch (written by npm run sync from spec/switch.js: change them there)
const classes = {
  root: "inline-flex items-center gap-3 cursor-pointer data-disabled:cursor-not-allowed data-disabled:opacity-50",
  control: "relative block shrink-0 rounded-full border border-foreground/10 bg-foreground/5 transition dark:bg-foreground/10 data-[state=checked]:bg-foreground/30 data-focus-visible:ring-3 data-focus-visible:ring-foreground/15",
  size: {
    sm: "h-5 w-10",
    md: "h-6 w-12",
  },
  thumb: "absolute inset-y-0 start-0 block w-1/2 transition-all data-[state=checked]:start-1/2 before:absolute before:inset-0.5 before:rounded-full before:bg-background before:shadow-md dark:before:bg-foreground/40",
  label: "select-none",
} as const;
// @end

export type SwitchProps = {
  label?: string;
  size?: keyof typeof classes.size;
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  name?: string;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
};

/** <Switch label="Autopilot" defaultChecked onCheckedChange={(on) => save(on)} /> */
export function Switch({ label, size = "md", checked, defaultChecked, disabled, name, onCheckedChange, className }: SwitchProps) {
  const service = useMachine(zag.machine, {
    id: useId(),
    checked,
    defaultChecked,
    disabled,
    name,
    onCheckedChange: (details) => onCheckedChange?.(details.checked),
  });
  const api = zag.connect(service, normalizeProps);
  return (
    <label {...api.getRootProps()} data-midone="switch" className={cn(classes.root, className)}>
      <input {...api.getHiddenInputProps()} />
      <span {...api.getControlProps()} className={cn(classes.control, classes.size[size])}>
        <span {...api.getThumbProps()} className={classes.thumb} />
      </span>
      {label && <span {...api.getLabelProps()} className={classes.label}>{label}</span>}
    </label>
  );
}
