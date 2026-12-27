// Tags Input: words typed into one field and kept as tags (labels, emails, skills). Zag's
// tags-input machine adds a tag on Enter or a comma, takes a pasted list, removes the last on
// Backspace, edits one on a double click.
export const name = "tags-input";

export const classes = {
  root: "grid gap-1.5",
  label: "text-sm font-medium",
  control: "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-control border border-input bg-card px-2 py-1.5 shadow-control transition-[box-shadow,border-color] duration-150 ease-out focus-within:ring-3 focus-within:ring-ring data-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:opacity-50",
  item: "contents",
  tag: "inline-flex h-6 max-w-full items-center gap-1 rounded-item bg-muted ps-2 pe-0.5 text-xs font-medium outline-none data-highlighted:ring-2 data-highlighted:ring-ring",
  text: "truncate",
  remove: "grid size-5 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground [&_svg]:size-3",
  edit: "h-6 w-20 rounded-item bg-transparent px-2 text-xs outline-none ring-2 ring-ring",
  input: "h-6 min-w-24 flex-1 bg-transparent px-1 text-sm outline-none placeholder:text-muted-foreground",
};

export const combinations = () => [];

const x = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`;
export const snippets = (c) => `<div data-midone="tags-input" class="${c.root}" data-value='["Design","Billing"]'>
  <label data-midone-part="label" class="${c.label}">Labels</label>
  <div data-midone-part="control" class="${c.control}">
    <template data-midone-part="item-template">
      <span data-midone-part="item" class="${c.item}">
        <span data-midone-part="item-preview" class="${c.tag}"><span data-midone-part="item-text" class="${c.text}"></span><button data-midone-part="item-delete-trigger" type="button" class="${c.remove}">${x}</button></span>
        <input data-midone-part="item-input" class="${c.edit}" />
      </span>
    </template>
    <input data-midone-part="input" placeholder="Add a label" class="${c.input}" />
  </div>
  <input data-midone-part="hidden-input" name="labels" />
</div>`;
