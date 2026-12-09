<script setup lang="ts">
import { cn } from "./cn";

// @midone-classes box (written by npm run sync from spec/box.js: change them there)
const classes = {
  base: "relative rounded-box border border-border bg-card bg-linear-to-b from-transparent to-accent shadow-box p-5 outline-none",
  raised: {
    none: "",
    single: "mb-2.5 box-stack",
    double: "mb-[18px] box-stack-2",
  },
} as const;
// @end

const props = withDefaults(defineProps<{ raised?: keyof typeof classes.raised; class?: string }>(), { raised: "none" });
</script>

<!-- <Box raised="double">...</Box> -->
<template>
  <div data-midone="box" :class="cn(classes.base, classes.raised[props.raised], props.class)"><slot /></div>
</template>
