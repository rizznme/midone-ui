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

const props = defineProps<{ label?: string; for?: string; description?: string; error?: string; class?: string }>();
</script>

<!-- <Field label="Email" for="email" description="Receipts go here." :error="errors.email"><Input id="email" /></Field> -->
<template>
  <div data-midone="field" :data-invalid="error ? '' : undefined" :class="cn(classes.root, props.class)">
    <label v-if="label" data-part="label" :for="props.for" :class="classes.label">{{ label }}</label>
    <slot />
    <p v-if="error" data-part="error" :class="classes.error">{{ error }}</p>
    <p v-else-if="description" data-part="description" :class="classes.description">{{ description }}</p>
  </div>
</template>
