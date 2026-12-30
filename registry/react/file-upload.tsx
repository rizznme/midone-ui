import * as zag from "@zag-js/file-upload";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes file-upload (written by npm run sync from spec/file-upload.js: change them there)
const classes = {
  root: "grid gap-3",
  label: "text-sm font-medium",
  dropzone: "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-box border border-dashed border-input bg-muted/40 px-6 py-8 text-center outline-none transition-[background-color,border-color] duration-150 ease-out hover:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring data-dragging:border-primary data-dragging:bg-primary/5 data-disabled:cursor-not-allowed data-disabled:opacity-50",
  icon: "mb-1 grid size-10 place-items-center rounded-full bg-card text-muted-foreground shadow-control [&_svg]:size-4.5",
  title: "text-sm font-medium",
  pick: "cursor-pointer font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:underline",
  hint: "text-xs text-muted-foreground",
  items: "grid gap-2",
  item: "flex items-center gap-3 rounded-control border border-border bg-card px-3 py-2 data-[type=rejected]:border-danger/40",
  name: "min-w-0 flex-1 truncate text-sm",
  size: "shrink-0 text-xs text-muted-foreground tabular-nums",
  error: "shrink-0 text-xs text-danger",
  remove: "grid size-7 shrink-0 cursor-pointer place-items-center rounded-item text-muted-foreground transition-colors hover:bg-accent hover:text-foreground [&_svg]:size-3.5",
} as const;
// @end

/** Why a file was turned down, in words. */
export const FILE_ERRORS: Record<string, string> = {
  FILE_INVALID_TYPE: "Not a kind it takes",
  FILE_TOO_LARGE: "Too large",
  FILE_TOO_SMALL: "Too small",
  TOO_MANY_FILES: "One too many",
  FILE_EXISTS: "Already added",
  FILE_INVALID: "Can't be read",
};

export type FileUploadProps = {
  label?: string;
  /** What it takes: "image/*", ["image/*", "application/pdf"], or { "text/csv": [".csv"] }. */
  accept?: string | string[] | Record<string, string[]>;
  maxFiles?: number;
  /** In bytes. */
  maxFileSize?: number;
  /** The quiet line under the drop area: what it takes. */
  hint?: string;
  disabled?: boolean;
  name?: string;
  onFilesChange?: (files: File[]) => void;
  className?: string;
};

/** <FileUpload label="Receipts" accept={["image/*", "application/pdf"]} maxFiles={5} hint="Pictures or PDFs, up to 5" onFilesChange={setFiles} /> */
export function FileUpload({ label, accept, maxFiles = 1, maxFileSize, hint, disabled, name, onFilesChange, className }: FileUploadProps) {
  const service = useMachine(zag.machine, {
    id: useId(), dir: useDir(),
    accept: accept as zag.Props["accept"],
    maxFiles,
    maxFileSize,
    disabled,
    name,
    onFileChange: (d) => onFilesChange?.(d.acceptedFiles),
  });
  const api = zag.connect(service, normalizeProps);
  // The whole area takes a drop or a click, but it isn't a second button around the "pick" button
  // inside it (a control in a control): the inner button is the one keyboards and screen readers use.
  const { role: _r, tabindex: _t, tabIndex: _ti, "aria-label": _l, ...dropzoneProps } = api.getDropzoneProps() as Record<string, unknown>;
  const x = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>;
  return (
    <div {...api.getRootProps()} data-midone="file-upload" className={cn(classes.root, className)}>
      {label && <label {...api.getLabelProps()} className={classes.label}>{label}</label>}
      <div {...dropzoneProps} className={classes.dropzone}>
        <span className={classes.icon}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 15V3m0 0L7 8m5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" /></svg>
        </span>
        <span className={classes.title}>
          Drop {maxFiles > 1 ? "files" : "a file"} here or <button {...api.getTriggerProps()} className={classes.pick}>pick {maxFiles > 1 ? "them" : "one"}</button>
        </span>
        {hint && <span className={classes.hint}>{hint}</span>}
      </div>
      <ul {...api.getItemGroupProps()} hidden={!api.acceptedFiles.length && !api.rejectedFiles.length} className={classes.items}>
        {api.acceptedFiles.map((file) => (
          <li key={file.name} {...api.getItemProps({ file })} className={classes.item}>
            <span {...api.getItemNameProps({ file })} className={classes.name}>{file.name}</span>
            <span {...api.getItemSizeTextProps({ file })} className={classes.size}>{api.getFileSize(file)}</span>
            <button {...api.getItemDeleteTriggerProps({ file })} className={classes.remove}>{x}</button>
          </li>
        ))}
        {api.rejectedFiles.map(({ file, errors }) => (
          <li key={`rejected-${file.name}`} {...api.getItemProps({ file, type: "rejected" })} className={classes.item}>
            <span {...api.getItemNameProps({ file, type: "rejected" })} className={classes.name}>{file.name}</span>
            <span className={classes.error}>{FILE_ERRORS[errors[0]] ?? "Turned down"}</span>
            <button {...api.getItemDeleteTriggerProps({ file, type: "rejected" })} className={classes.remove}>{x}</button>
          </li>
        ))}
      </ul>
      <input {...api.getHiddenInputProps()} />
    </div>
  );
}
