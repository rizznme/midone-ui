<script setup lang="ts">
import * as zag from "@zag-js/menu";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, useId } from "vue";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes breadcrumb (written by npm run sync from spec/breadcrumb.js: change them there)
const classes = {
  list: "flex flex-wrap items-center gap-1.5 text-muted-foreground",
  item: "inline-flex items-center",
  link: "rounded-item transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring hover:text-foreground",
  current: "font-medium text-foreground",
  separator: "flex [&>svg]:size-3.5 rtl:[&>svg]:-scale-x-100",
  more: "flex h-6 cursor-pointer items-center rounded-item px-1 transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring hover:bg-accent hover:text-foreground data-[state=open]:bg-accent data-[state=open]:text-foreground [&>svg]:size-4",
  positioner: "z-50",
  content: "min-w-40 p-1.5 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  menuItem: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
} as const;
// @end

export type BreadcrumbItem = { label: string; href?: string };
// With a router, navigate opens every link through it: :navigate="(href) => router.push(href)"
const props = defineProps<{ items: BreadcrumbItem[]; max?: number; navigate?: (href: string) => void; class?: string }>();

// With max, a longer trail keeps its first step and its last max - 1; the ones between
// fold into "..." that opens them as a menu of links.
const fold = computed(() => props.max !== undefined && props.max >= 2 && props.items.length > props.max);
const hidden = computed(() => (fold.value ? props.items.slice(1, props.items.length - (props.max! - 1)) : []));
const shown = computed(() => (fold.value ? [props.items[0], null, ...props.items.slice(props.items.length - (props.max! - 1))] : props.items));

const id = useId()!;
const dir = useDir();
const service = useMachine(zag.machine, computed(() => ({ id, dir: dir.value, ...(props.navigate && { navigate: (d: { node: HTMLAnchorElement }) => props.navigate!(d.node.getAttribute("href")!) }) })));
// A plain click goes through navigate; one meant for a new tab stays the browser's.
const follow = (event: MouseEvent, href?: string) => {
  if (!props.navigate || !href || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  props.navigate(href);
};
const api = computed(() => zag.connect(service, normalizeProps));
</script>

<!--
  <Breadcrumb :items="[{ label: 'Store', href: '/' }, { label: 'Inventory' }]" />
  <Breadcrumb :items="trail" :max="3" />   (first step, "...", last two)
-->
<template>
  <nav data-midone="breadcrumb" aria-label="Breadcrumb">
    <ol :class="cn(classes.list, props.class)">
      <template v-for="(item, i) in shown" :key="i">
        <li v-if="i > 0" role="presentation" aria-hidden="true" :class="classes.separator">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg>
        </li>
        <li :class="classes.item">
          <template v-if="item === null">
            <button v-bind="api.getTriggerProps()" aria-label="Show the hidden steps" :class="classes.more">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></svg>
            </button>
            <div v-bind="api.getPositionerProps()" :class="classes.positioner">
              <div v-bind="api.getContentProps()" :class="classes.content">
                <a v-for="(h, j) in hidden" :key="j" v-bind="api.getItemProps({ value: h.href ?? String(j) })" :href="h.href" :class="classes.menuItem" @click="follow($event, h.href)">{{ h.label }}</a>
              </div>
            </div>
          </template>
          <span v-else-if="i === shown.length - 1 || !item.href" :aria-current="i === shown.length - 1 ? 'page' : undefined" :class="i === shown.length - 1 ? classes.current : undefined">{{ item.label }}</span>
          <a v-else :href="item.href" :class="classes.link" @click="follow($event, item.href)">{{ item.label }}</a>
        </li>
      </template>
    </ol>
  </nav>
</template>
