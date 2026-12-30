import * as zag from "@zag-js/tags-input";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes tags-input (written by npm run sync from spec/tags-input.js: change them there)
const classes = {
  root: "grid gap-1.5",
  label: "text-sm font-medium",
  control: "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-control border border-input bg-card px-2 py-1.5 shadow-control transition-[box-shadow,border-color] duration-150 ease-out focus-within:ring-3 focus-within:ring-ring data-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:opacity-50",
  item: "contents",
  tag: "inline-flex h-6 max-w-full items-center gap-1 rounded-item bg-muted ps-2 pe-0.5 text-xs font-medium outline-none data-highlighted:ring-2 data-highlighted:ring-ring",
  text: "truncate",
  remove: "grid size-5 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground [&_svg]:size-3",
  edit: "h-6 w-20 rounded-item bg-transparent px-2 text-xs outline-none ring-2 ring-ring",
  input: "h-6 min-w-24 flex-1 bg-transparent px-1 text-sm outline-none placeholder:text-muted-foreground",
} as const;
// @end

export type TagsInputProps = {
  label?: string;
  value?: string[];
  defaultValue?: string[];
  placeholder?: string;
  /** The most tags it takes. */
  max?: number;
  disabled?: boolean;
  invalid?: boolean;
  name?: string;
  onValueChange?: (value: string[]) => void;
  className?: string;
};

/** <TagsInput label="Labels" defaultValue={["Design"]} placeholder="Add a label" onValueChange={setLabels} /> */
export function TagsInput({ label, value, defaultValue, placeholder, max, disabled, invalid, name, onValueChange, className }: TagsInputProps) {
  const service = useMachine(zag.machine, {
    id: useId(), dir: useDir(),
    value,
    defaultValue,
    max,
    disabled,
    invalid,
    name,
    addOnPaste: true,
    blurBehavior: "add",
    onValueChange: (d) => onValueChange?.(d.value),
  });
  const api = zag.connect(service, normalizeProps);
  return (
    <div {...api.getRootProps()} data-midone="tags-input" className={cn(classes.root, className)}>
      {label && <label {...api.getLabelProps()} className={classes.label}>{label}</label>}
      <div {...api.getControlProps()} className={classes.control}>
        {api.value.map((tag, index) => (
          <span key={`${tag}-${index}`} {...api.getItemProps({ index, value: tag })} className={classes.item}>
            <span {...api.getItemPreviewProps({ index, value: tag })} className={classes.tag}>
              <span {...api.getItemTextProps({ index, value: tag })} className={classes.text}>{tag}</span>
              <button {...api.getItemDeleteTriggerProps({ index, value: tag })} className={classes.remove}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </span>
            <input {...api.getItemInputProps({ index, value: tag })} className={classes.edit} />
          </span>
        ))}
        <input {...api.getInputProps()} placeholder={api.atMax ? undefined : placeholder} className={classes.input} />
      </div>
      <input {...api.getHiddenInputProps()} />
    </div>
  );
}
