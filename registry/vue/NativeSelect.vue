<script setup lang="ts">
import { cn } from "./cn";

// @midone-classes native-select (written by npm run sync from spec/native-select.js: change them there)
const classes = {
  root: "relative flex w-full",
  select: "flex w-full min-w-0 rounded-xl border border-foreground/15 bg-background shadow-sm/5 backdrop-blur-lg transition-[color,box-shadow] outline-none placeholder:text-foreground/60 selection:bg-foreground/70 selection:text-background focus-visible:border-foreground/30 focus-visible:ring-3 focus-visible:ring-foreground/10 aria-invalid:border-danger aria-invalid:ring-danger/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 file:me-3 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground appearance-none cursor-pointer ps-3 pe-9",
  size: {
    sm: "h-8 text-xs",
    md: "h-9 text-sm",
    lg: "h-10 text-base",
    xl: "h-12 text-lg",
  },
  chevron: "pointer-events-none absolute inset-y-0 end-3 my-auto flex items-center opacity-60 [&>svg]:size-4",
} as const;
// @end

defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps<{ size?: keyof typeof classes.size; class?: string }>(), { size: "md" });
const model = defineModel<string>();
</script>

<!-- <NativeSelect v-model="country"><option>Indonesia</option></NativeSelect> -->
<template>
  <span data-midone="native-select" :class="classes.root">
    <select v-model="model" v-bind="$attrs" :class="cn(classes.select, classes.size[props.size], props.class)"><slot /></select>
    <span aria-hidden="true" :class="classes.chevron">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>
    </span>
  </span>
</template>
