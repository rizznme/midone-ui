import { cn } from "./cn";
import { fileInfo } from "./file-icon-core";

// @midone-classes file-icon (written by npm run sync from spec/file-icon.js: change them there)
const classes = {
  root: "relative inline-flex shrink-0",
  size: {
    sm: "w-9",
    md: "w-12",
    lg: "w-16",
  },
  sheet: "relative aspect-[4/5] w-full",
  page: "size-full overflow-visible [&_*]:[vector-effect:non-scaling-stroke]",
  pageBody: "fill-card stroke-input",
  pageFold: "fill-muted stroke-input",
  image: "size-full rounded-item object-cover",
  tag: "absolute -start-1 bottom-[18%] rounded-[calc(var(--radius-item)*0.5)] border bg-card font-semibold tracking-normal uppercase",
  tagSize: {
    sm: "px-1 py-px text-[0.5rem]",
    md: "px-1.5 py-0.5 text-[0.625rem]",
    lg: "px-2 py-0.5 text-xs",
  },
  kind: {
    pdf: "border-danger/30 bg-linear-to-r from-danger/12 to-danger/12 text-danger",
    doc: "border-primary/30 bg-linear-to-r from-primary/12 to-primary/12 text-primary",
    sheet: "border-success/30 bg-linear-to-r from-success/12 to-success/12 text-success",
    slide: "border-pending/30 bg-linear-to-r from-pending/12 to-pending/12 text-pending",
    archive: "border-warning/30 bg-linear-to-r from-warning/12 to-warning/12 text-warning",
    file: "border-secondary/30 bg-linear-to-r from-secondary/12 to-secondary/12 text-secondary",
  },
  folder: "w-full overflow-visible [&_*]:[vector-effect:non-scaling-stroke]",
  folderBack: "fill-muted stroke-input",
  folderFront: "fill-card stroke-input",
} as const;
// @end

export type FileIconProps = {
  /** The file's name: its extension gives the tag and its color. */
  name?: string;
  /** A picture's address: shows it on the sheet instead of a tag. */
  src?: string;
  folder?: boolean;
  /** The tag's text, instead of the extension. */
  label?: string;
  size?: keyof typeof classes.size;
  className?: string;
};

/** <FileIcon name="report.pdf" />   <FileIcon folder />   <FileIcon src={photo.url} /> */
export function FileIcon({ name, src, folder, label, size = "md", className }: FileIconProps) {
  const { kind, ext } = fileInfo(name);
  return (
    <div data-midone="file-icon" className={cn(classes.root, classes.size[size], className)}>
      {folder ? (
        <svg viewBox="0 0 40 32" className={classes.folder}>
          <path className={classes.folderBack} strokeWidth="1" d="M0 5a3 3 0 0 1 3-3h10l4 4h20a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3Z" />
          <path className={classes.folderFront} strokeWidth="1" d="M0 11a3 3 0 0 1 3-3h34a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3Z" />
        </svg>
      ) : (
        <>
          <div className={classes.sheet}>
            {src ? (
              <img src={src} alt={name ?? ""} className={classes.image} />
            ) : (
              <svg viewBox="0 0 40 50" className={classes.page}>
                <path className={classes.pageBody} strokeWidth="1" d="M6 1h20l13 13v30a5 5 0 0 1-5 5H6a5 5 0 0 1-5-5V6a5 5 0 0 1 5-5Z" />
                <path className={classes.pageFold} strokeWidth="1" strokeLinejoin="round" d="M26 1v8a5 5 0 0 0 5 5h8" />
              </svg>
            )}
          </div>
          {!src && (label ?? ext) && <span className={cn(classes.tag, classes.tagSize[size], classes.kind[kind])}>{label ?? ext}</span>}
        </>
      )}
    </div>
  );
}
