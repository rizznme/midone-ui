<script setup lang="ts">
import { cn } from "./cn";

// @midone-classes separator (written by npm run sync from spec/separator.js: change them there)
const classes = {
  base: "shrink-0 bg-foreground/15 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
} as const;
// @end

const props = withDefaults(defineProps<{ orientation?: "horizontal" | "vertical"; class?: string }>(), { orientation: "horizontal" });
</script>

<!-- <Separator orientation="vertical" /> -->
<template>
  <div data-midone="separator" role="separator" :aria-orientation="orientation" :data-orientation="orientation" :class="cn(classes.base, props.class)" />
</template>
