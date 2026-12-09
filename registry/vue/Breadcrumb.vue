<script setup lang="ts">
import { cn } from "./cn";

// @midone-classes breadcrumb (written by npm run sync from spec/breadcrumb.js: change them there)
const classes = {
  list: "flex flex-wrap items-center gap-1.5 text-foreground/70",
  item: "inline-flex items-center",
  link: "rounded-md outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-foreground/15",
  current: "font-medium text-foreground",
  separator: "flex opacity-60 [&>svg]:size-3.5",
} as const;
// @end

export type BreadcrumbItem = { label: string; href?: string };
const props = defineProps<{ items: BreadcrumbItem[]; class?: string }>();
</script>

<!-- <Breadcrumb :items="[{ label: 'Store', href: '/' }, { label: 'Inventory' }]" /> -->
<template>
  <nav data-midone="breadcrumb" aria-label="Breadcrumb">
    <ol :class="cn(classes.list, props.class)">
      <template v-for="(item, i) in items" :key="i">
        <li v-if="i > 0" role="presentation" aria-hidden="true" :class="classes.separator">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg>
        </li>
        <li :class="classes.item">
          <span v-if="i === items.length - 1 || !item.href" :aria-current="i === items.length - 1 ? 'page' : undefined" :class="i === items.length - 1 ? classes.current : undefined">{{ item.label }}</span>
          <a v-else :href="item.href" :class="classes.link">{{ item.label }}</a>
        </li>
      </template>
    </ol>
  </nav>
</template>
