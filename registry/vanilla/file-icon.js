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
  sheet: "relative aspect-[4/5] w-full overflow-hidden rounded-item bg-linear-to-b from-input to-muted [clip-path:polygon(0_0,70%_0,100%_24%,100%_100%,0_100%)] before:absolute before:top-0 before:right-0 before:h-[24%] before:w-[30%] before:rounded-bl-[calc(var(--radius-item)*0.6)] before:bg-muted-foreground/35",
  image: "size-full object-cover",
  tag: "absolute -start-1 bottom-[18%] rounded-[calc(var(--radius-item)*0.5)] font-semibold tracking-normal uppercase shadow-control",
  tagSize: {
    sm: "px-1 py-px text-[0.5rem]",
    md: "px-1.5 py-0.5 text-[0.625rem]",
    lg: "px-2 py-0.5 text-xs",
  },
  kind: {
    pdf: "bg-danger text-danger-foreground",
    doc: "bg-primary text-primary-foreground",
    sheet: "bg-success text-success-foreground",
    slide: "bg-pending text-pending-foreground",
    archive: "bg-warning text-warning-foreground",
    file: "bg-secondary text-secondary-foreground",
  },
  folder: "w-full",
  folderBack: "fill-primary/40",
  folderFront: "fill-primary/75",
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
