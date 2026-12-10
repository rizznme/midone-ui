// File Icon for plain HTML, Laravel Blade and Django. A file's icon needs this script to
// write its tag from data-name; pictures and folders are markup alone (file-icon.html).
//
//   import { initFileIcon } from "./file-icon.js";
//   document.querySelectorAll('[data-midone="file-icon"][data-name]').forEach((el) => initFileIcon(el));
//
// On the root: data-name ("report.pdf"), data-label (instead of the extension), data-size.
import { fileInfo } from "./file-icon-core.js";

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
};
// @end

export { classes };

/** Writes the tag of the file icon in `root` from its data-name. */
export function initFileIcon(root) {
  const { kind, ext } = fileInfo(root.dataset.name);
  const tag = root.querySelector('[data-midone-part="tag"]');
  const text = root.dataset.label ?? ext;
  if (!tag) return;
  if (!text) return tag.remove();
  tag.className = `${classes.tag} ${classes.tagSize[root.dataset.size ?? "md"]} ${classes.kind[kind]}`;
  tag.textContent = text;
}
