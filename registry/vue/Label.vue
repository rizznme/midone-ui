<script setup lang="ts">
import { cn } from "./cn";

// @midone-classes field (written by npm run sync from spec/field.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-2 data-invalid:[&_[data-part=label]]:text-danger",
  label: "font-medium",
  description: "text-sm leading-normal text-muted-foreground",
  error: "text-sm text-danger",
} as const;
// @end

const props = defineProps<{ for?: string; class?: string }>();
</script>

<!-- <Label for="email">Email</Label> -->
<template>
  <label data-midone="label" :for="props.for" :class="cn(classes.label, props.class)"><slot /></label>
</template>
