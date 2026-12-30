<script setup lang="ts">
import * as zag from "@zag-js/file-upload";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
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
const FILE_ERRORS: Record<string, string> = {
  FILE_INVALID_TYPE: "Not a kind it takes",
  FILE_TOO_LARGE: "Too large",
  FILE_TOO_SMALL: "Too small",
  TOO_MANY_FILES: "One too many",
  FILE_EXISTS: "Already added",
  FILE_INVALID: "Can't be read",
};

const props = withDefaults(
  defineProps<{ label?: string; accept?: string | string[] | Record<string, string[]>; maxFiles?: number; maxFileSize?: number; hint?: string; disabled?: boolean; name?: string; class?: string }>(),
  { maxFiles: 1 },
);
const emit = defineEmits<{ filesChange: [files: File[]] }>();

const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({
  id, dir: dir.value,
  accept: props.accept as zag.Props["accept"],
  maxFiles: props.maxFiles,
  maxFileSize: props.maxFileSize,
  disabled: props.disabled,
  name: props.name,
  onFileChange: (d: { acceptedFiles: File[] }) => emit("filesChange", d.acceptedFiles),
})));
const api = computed(() => zag.connect(service, normalizeProps));
// The whole area takes a drop or a click, but it isn't a second button around the "pick" button
// inside it (a control in a control): the inner button is the one keyboards and screen readers use.
const dropzoneProps = computed(() => {
  const { role: _r, tabindex: _t, tabIndex: _ti, "aria-label": _l, ...p } = api.value.getDropzoneProps() as Record<string, unknown>;
  return p;
});
const many = computed(() => props.maxFiles > 1);
</script>

<!-- <FileUpload label="Receipts" :accept="['image/*', 'application/pdf']" :max-files="5" hint="Pictures or PDFs, up to 5" @files-change="(f) => (files = f)" /> -->
<template>
  <div v-bind="api.getRootProps()" data-midone="file-upload" :class="cn(classes.root, props.class)">
    <label v-if="label" v-bind="api.getLabelProps()" :class="classes.label">{{ label }}</label>
    <div v-bind="dropzoneProps" :class="classes.dropzone">
      <span :class="classes.icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m0 0L7 8m5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" /></svg>
      </span>
      <span :class="classes.title">Drop {{ many ? "files" : "a file" }} here or <button v-bind="api.getTriggerProps()" :class="classes.pick">pick {{ many ? "them" : "one" }}</button></span>
      <span v-if="hint" :class="classes.hint">{{ hint }}</span>
    </div>
    <ul v-bind="api.getItemGroupProps()" :hidden="!api.acceptedFiles.length && !api.rejectedFiles.length" :class="classes.items">
      <li v-for="file in api.acceptedFiles" :key="file.name" v-bind="api.getItemProps({ file })" :class="classes.item">
        <span v-bind="api.getItemNameProps({ file })" :class="classes.name">{{ file.name }}</span>
        <span v-bind="api.getItemSizeTextProps({ file })" :class="classes.size">{{ api.getFileSize(file) }}</span>
        <button v-bind="api.getItemDeleteTriggerProps({ file })" :class="classes.remove"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg></button>
      </li>
      <li v-for="r in api.rejectedFiles" :key="`rejected-${r.file.name}`" v-bind="api.getItemProps({ file: r.file, type: 'rejected' })" :class="classes.item">
        <span v-bind="api.getItemNameProps({ file: r.file, type: 'rejected' })" :class="classes.name">{{ r.file.name }}</span>
        <span :class="classes.error">{{ FILE_ERRORS[r.errors[0]] ?? "Turned down" }}</span>
        <button v-bind="api.getItemDeleteTriggerProps({ file: r.file, type: 'rejected' })" :class="classes.remove"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg></button>
      </li>
    </ul>
    <input v-bind="api.getHiddenInputProps()" />
  </div>
</template>
