<script setup lang="ts">
import * as zag from "@zag-js/pagination";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

// @midone-classes pagination (written by npm run sync from spec/pagination.js: change them there)
const classes = {
  root: "flex flex-wrap items-center gap-1",
  item: "inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-xl px-3 text-sm outline-none hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-foreground/15 data-selected:border data-selected:border-foreground/10 data-selected:bg-background data-selected:font-medium data-selected:shadow-md/5",
  step: "inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-xl px-3 text-sm outline-none hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-foreground/15 gap-1 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:bg-transparent [&>svg]:size-4",
  ellipsis: "inline-flex h-9 min-w-9 items-center justify-center text-sm opacity-60",
} as const;
// @end

const props = withDefaults(defineProps<{ count: number; pageSize?: number; defaultPage?: number; siblingCount?: number; class?: string }>(), { pageSize: 10, defaultPage: 1, siblingCount: 1 });
const page = defineModel<number>("page", { default: undefined });
const id = useId()!;
const service = useMachine(zag.machine, () => ({
  id,
  count: props.count,
  pageSize: props.pageSize,
  page: page.value,
  defaultPage: props.defaultPage,
  siblingCount: props.siblingCount,
  onPageChange: (d: { page: number }) => (page.value = d.page),
}));
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!-- <Pagination v-model:page="page" :count="120" :page-size="10" /> -->
<template>
  <nav v-bind="api.getRootProps()" data-midone="pagination" :class="cn(classes.root, props.class)">
    <button v-bind="api.getPrevTriggerProps()" :class="classes.step">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6" /></svg>
    </button>
    <template v-for="(p, index) in api.pages" :key="index">
      <button v-if="p.type === 'page'" v-bind="api.getItemProps(p)" :class="classes.item">{{ p.value }}</button>
      <span v-else v-bind="api.getEllipsisProps({ index })" :class="classes.ellipsis">…</span>
    </template>
    <button v-bind="api.getNextTriggerProps()" :class="classes.step">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg>
    </button>
  </nav>
</template>
