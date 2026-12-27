// File Upload: a place to drop files or pick them, and the list of what was picked. Zag's
// file-upload machine checks each file's kind, size and count, and says why one was turned down.
export const name = "file-upload";

export const classes = {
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
};

export const combinations = () => [];

const upload = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m0 0L7 8m5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/></svg>`;
const x = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`;
export const snippets = (c) => `<div data-midone="file-upload" class="${c.root}" data-max-files="5" data-accept="image/*,application/pdf">
  <label data-midone-part="label" class="${c.label}">Receipts</label>
  <div data-midone-part="dropzone" class="${c.dropzone}">
    <span class="${c.icon}">${upload}</span>
    <span class="${c.title}">Drop files here or <button data-midone-part="trigger" type="button" class="${c.pick}">pick them</button></span>
    <span class="${c.hint}">Pictures or PDFs, up to 5</span>
  </div>
  <ul data-midone-part="item-group" class="${c.items}" hidden>
    <template data-midone-part="item-template">
      <li data-midone-part="item" class="${c.item}"><span data-midone-part="item-name" class="${c.name}"></span><span data-midone-part="item-size-text" class="${c.size}"></span><button data-midone-part="item-delete-trigger" type="button" class="${c.remove}">${x}</button></li>
    </template>
  </ul>
  <input data-midone-part="hidden-input" name="receipts" />
</div>`;
