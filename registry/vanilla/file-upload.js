// File Upload for plain HTML, Laravel Blade and Django. Copy the markup from file-upload.html (its
// <template> is how one picked file is listed), then start each one on the page:
//
//   import { initFileUpload } from "./file-upload.js";
//   document.querySelectorAll('[data-midone="file-upload"]').forEach((el) => initFileUpload(el, { onFilesChange: (files) => upload(files) }));
//
// data-accept ("image/*,application/pdf"), data-max-files and data-max-file-size (bytes) say what
// it takes. A form posts the files under the hidden input's name.
import * as zag from "@zag-js/file-upload";
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla";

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
};
// @end
export { classes };

/** Why a file was turned down, in words. */
export const FILE_ERRORS = {
  FILE_INVALID_TYPE: "Not a kind it takes",
  FILE_TOO_LARGE: "Too large",
  FILE_TOO_SMALL: "Too small",
  TOO_MANY_FILES: "One too many",
  FILE_EXISTS: "Already added",
  FILE_INVALID: "Can't be read",
};

let count = 0;

/** Starts the file upload in `root`. Returns a function that stops it; its clear() empties it. */
export function initFileUpload(root, { onFilesChange } = {}) {
  const part = (name, from = root) => from.querySelector(`[data-midone-part="${name}"]`);
  const group = part("item-group");
  const template = part("item-template");
  const hidden = part("hidden-input");
  const accept = root.dataset.accept ? root.dataset.accept.split(",").map((s) => s.trim()) : undefined;
  const service = new VanillaMachine(zag.machine, {
    id: root.id || `midone-file-upload-${++count}`,
    dir: document.documentElement.getAttribute("dir") === "rtl" ? "rtl" : "ltr",
    accept,
    maxFiles: Number(root.dataset.maxFiles ?? 1),
    maxFileSize: root.dataset.maxFileSize ? Number(root.dataset.maxFileSize) : undefined,
    disabled: root.hasAttribute("data-disabled"),
    name: hidden?.getAttribute("name") ?? undefined,
    onFileChange: (d) => onFilesChange?.(d.acceptedFiles),
  });
  let drawn = null;
  let rows = [];
  const render = () => {
    const api = zag.connect(service.service, normalizeProps);
    const list = [...api.acceptedFiles.map((file) => ({ file, type: "accepted" })), ...api.rejectedFiles.map((r) => ({ file: r.file, type: "rejected", error: r.errors[0] }))];
    const key = list.map((f) => `${f.type}:${f.file.name}:${f.file.size}`).join("|");
    if (key !== drawn) {
      rows.forEach((n) => n.remove());
      rows = list.map((f) => {
        const node = template.content.firstElementChild.cloneNode(true);
        part("item-name", node).textContent = f.file.name;
        const size = part("item-size-text", node);
        if (f.type === "rejected") {
          size.textContent = FILE_ERRORS[f.error] ?? "Turned down";
          size.className = classes.error;
        } else size.textContent = api.getFileSize(f.file);
        group.append(node);
        return node;
      });
      group.hidden = list.length === 0;
      drawn = key;
    }
    spreadProps(root, api.getRootProps());
    if (part("label")) spreadProps(part("label"), api.getLabelProps());
    // The whole area takes a drop or a click, but it isn't a second button around the "pick" button
    // inside it (a control in a control): the inner button is the one keyboards and screen readers use.
    spreadProps(part("dropzone"), Object.fromEntries(Object.entries(api.getDropzoneProps()).filter(([k]) => !["role", "tabindex", "tabIndex", "aria-label"].includes(k))));
    spreadProps(part("trigger"), api.getTriggerProps());
    spreadProps(group, api.getItemGroupProps());
    rows.forEach((node, i) => {
      const item = { file: list[i].file, type: list[i].type };
      spreadProps(node, api.getItemProps(item));
      spreadProps(part("item-name", node), api.getItemNameProps(item));
      if (item.type === "accepted") spreadProps(part("item-size-text", node), api.getItemSizeTextProps(item));
      spreadProps(part("item-delete-trigger", node), api.getItemDeleteTriggerProps(item));
    });
    if (hidden) spreadProps(hidden, api.getHiddenInputProps());
  };
  render();
  service.subscribe(render);
  service.start();
  const stop = () => service.stop();
  stop.clear = () => zag.connect(service.service, normalizeProps).clearFiles();
  return stop;
}
