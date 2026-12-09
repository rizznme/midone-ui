<script setup lang="ts">
import { computed } from "vue";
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
} as const;
// @end

const props = withDefaults(
  defineProps<{
    /** The file's name: its extension gives the tag and its color. */
    name?: string;
    /** A picture's address: shows it on the sheet instead of a tag. */
    src?: string;
    folder?: boolean;
    /** The tag's text, instead of the extension. */
    label?: string;
    size?: keyof typeof classes.size;
    class?: string;
  }>(),
  { size: "md" },
);
const info = computed(() => fileInfo(props.name));
const tag = computed(() => props.label ?? info.value.ext);
</script>

<!-- <FileIcon name="report.pdf" />   <FileIcon folder />   <FileIcon :src="photo.url" /> -->
<template>
  <div data-midone="file-icon" :class="cn(classes.root, classes.size[size], props.class)">
    <svg v-if="folder" viewBox="0 0 40 32" :class="classes.folder">
      <path :class="classes.folderBack" d="M0 5a3 3 0 0 1 3-3h10l4 4h20a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3Z" />
      <path :class="classes.folderFront" d="M0 11a3 3 0 0 1 3-3h34a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3Z" />
    </svg>
    <template v-else>
      <div :class="classes.sheet"><img v-if="src" :src="src" :alt="name ?? ''" :class="classes.image" /></div>
      <span v-if="!src && tag" :class="cn(classes.tag, classes.tagSize[size], classes.kind[info.kind])">{{ tag }}</span>
    </template>
  </div>
</template>
