// File Icon: a sheet with a folded corner and a tag in the color of its kind, a folder,
// or a picture's thumbnail on the sheet.
export const name = "file-icon";

export const classes = {
  root: "relative inline-flex shrink-0",
  size: { sm: "w-9", md: "w-12", lg: "w-16" },
  // The sheet: drawn in outline, like the icons around it, its top right corner folded.
  sheet: "relative aspect-[4/5] w-full",
  // Lines 1px at any size, like the borders around them (and Illustration's).
  page: "size-full overflow-visible [&_*]:[vector-effect:non-scaling-stroke]",
  pageBody: "fill-card stroke-input",
  pageFold: "fill-muted stroke-input",
  image: "size-full rounded-item object-cover",
  // The tag: an outline badge in the color of the file's kind.
  tag: "absolute -start-1 bottom-[18%] rounded-[calc(var(--radius-item)*0.5)] border bg-card font-semibold tracking-normal uppercase",
  tagSize: { sm: "px-1 py-px text-[0.5rem]", md: "px-1.5 py-0.5 text-[0.625rem]", lg: "px-2 py-0.5 text-xs" },
  kind: {
    pdf: "border-danger/30 bg-linear-to-r from-danger/12 to-danger/12 text-danger",
    doc: "border-primary/30 bg-linear-to-r from-primary/12 to-primary/12 text-primary",
    sheet: "border-success/30 bg-linear-to-r from-success/12 to-success/12 text-success",
    slide: "border-pending/30 bg-linear-to-r from-pending/12 to-pending/12 text-pending",
    archive: "border-warning/30 bg-linear-to-r from-warning/12 to-warning/12 text-warning",
    file: "border-secondary/30 bg-linear-to-r from-secondary/12 to-secondary/12 text-secondary",
  },
  folder: "w-full overflow-visible [&_*]:[vector-effect:non-scaling-stroke]",
  // The folder drawn like the sheet: its front white and its back flap grey like the
  // sheet's fold, both in the sheet's outline.
  folderBack: "fill-muted stroke-input",
  folderFront: "fill-card stroke-input",
};

export const combinations = (c) => Object.values(c.tagSize).flatMap((s) => Object.values(c.kind).map((k) => [c.tag, s, k]));

const FOLDER = (c) => `<svg viewBox="0 0 40 32" class="${c.folder}"><path class="${c.folderBack}" stroke-width="1" d="M0 5a3 3 0 0 1 3-3h10l4 4h20a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3Z"/><path class="${c.folderFront}" stroke-width="1" d="M0 11a3 3 0 0 1 3-3h34a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3Z"/></svg>`;

const PAGE = (c) => `<svg viewBox="0 0 40 50" class="${c.page}"><path class="${c.pageBody}" stroke-width="1" d="M6 1h20l13 13v30a5 5 0 0 1-5 5H6a5 5 0 0 1-5-5V6a5 5 0 0 1 5-5Z"/><path class="${c.pageFold}" stroke-width="1" stroke-linejoin="round" d="M26 1v8a5 5 0 0 0 5 5h8"/></svg>`;

export const snippets = (c) => `<!-- file-icon: give it data-name, file-icon.js writes the tag and its color from the
     extension. data-size: sm, md (the default) or lg. -->
<div data-midone="file-icon" data-name="report.pdf" class="${c.root} ${c.size.md}">
  <div data-midone-part="sheet" class="${c.sheet}">${PAGE(c)}</div>
  <span data-midone-part="tag" class="${c.tag}"></span>
</div>

<!-- a picture: its thumbnail on the sheet, no script needed -->
<div data-midone="file-icon" class="${c.root} ${c.size.md}">
  <div data-midone-part="sheet" class="${c.sheet}"><img src="/photo.jpg" alt="" class="${c.image}" /></div>
</div>

<!-- a folder, no script needed -->
<div data-midone="file-icon" class="${c.root} ${c.size.md}">${FOLDER(c)}</div>`;
