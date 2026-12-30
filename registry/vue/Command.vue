<script setup lang="ts">
import * as zag from "@zag-js/dialog";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch, type Component } from "vue";
import { cn } from "./cn";
import { commandGroups, commandStep, commandView, type CommandItem } from "./command-core";

import { useDir } from "./dir";
// @midone-classes command (written by npm run sync from spec/command.js: change them there)
const classes = {
  trigger: "relative flex h-9 cursor-pointer items-center gap-2.5 rounded-full border border-border bg-card px-3.5 text-sm text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
  triggerLabel: "me-auto",
  layer: "contents",
  backdrop: "fixed inset-0 z-70 bg-overlay backdrop-blur-xs transition-[opacity,display] duration-200 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-150",
  positioner: "fixed inset-0 z-70 flex items-start justify-center px-4 pt-[10vh] transition-[display] transition-discrete duration-150",
  content: "w-full max-w-2xl overflow-hidden rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  title: "sr-only",
  search: "flex items-center gap-3 px-5 text-muted-foreground [&>svg]:size-[1.125rem] [&>svg]:shrink-0",
  input: "h-14 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground",
  close: "flex h-6 shrink-0 cursor-pointer items-center rounded-md border border-border px-1.5 text-xs text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring",
  filters: "flex flex-wrap gap-2 border-t border-dashed border-border px-5 py-3.5",
  filter: "flex h-8 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-3.5 text-sm text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring data-selected:border-primary/30 data-selected:bg-primary/8 data-selected:text-primary [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:stroke-[1.5]",
  list: "max-h-[min(60vh,34rem)] scroll-py-2 overflow-y-auto border-t border-dashed border-border",
  group: "border-dashed border-border px-3 py-3 [[role=group]:not([hidden])~&]:border-t",
  groupHead: "flex items-center justify-between gap-3 px-2.5 pb-2",
  groupLabel: "text-xs tracking-wider text-muted-foreground uppercase",
  seeAll: "cursor-pointer text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:underline",
  item: "flex cursor-pointer items-center gap-3 rounded-item px-2.5 py-2 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
  media: "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-control border border-border bg-muted text-muted-foreground [&>img]:size-full [&>img]:object-cover [&>svg]:size-4 [&>svg]:stroke-[1.5]",
  text: "flex min-w-0 flex-1 items-baseline gap-2",
  label: "shrink-0 text-sm text-foreground",
  description: "truncate text-sm text-muted-foreground",
  hint: "ms-auto shrink-0 ps-4 text-xs text-muted-foreground",
  empty: "px-2.5 py-10 text-center text-muted-foreground",
} as const;
// @end

export type { CommandItem };
/** An item, with an icon (any component, like a Lucide one) when it has no picture. */
export type CommandEntry = CommandItem & { icon?: Component };
const props = withDefaults(
  defineProps<{
    items: CommandEntry[];
    placeholder?: string;
    /** Read out to screen readers as the palette's name. */
    title?: string;
    /** Shown when nothing matches. */
    empty?: string;
    /** The letter that opens it with ⌘ or Ctrl; false for none. */
    shortcut?: string | false;
    /** Words in the pill, between the icon and the shortcut. */
    label?: string;
    /** A chip per group above the list, to search in that group only. */
    filters?: boolean;
    /** An icon for a group's chip, by the group's name. */
    groupIcons?: Record<string, Component>;
    /** How many items each group shows before its "See all" (0 for all of them). */
    limit?: number;
    /** The "See all" link's words. */
    seeAll?: string;
    /** The palette goes to the end of <body> (true), or stays where it is written. */
    portal?: boolean;
    class?: string;
  }>(),
  { placeholder: "Search...", title: "Search", empty: "Nothing found.", shortcut: "k", filters: false, limit: 0, seeAll: "See all", portal: true },
);
const emit = defineEmits<{ select: [value: string] }>();

const id = useId()!;
const dir = useDir();
const query = ref("");
const group = ref<string | null>(null);
const active = ref(-1);
const input = ref<HTMLInputElement>();
const groups = computed(() => commandGroups(props.items));
const labels = computed(() => groups.value.map((g) => g.label).filter(Boolean));
const order = computed(() => groups.value.flatMap((g) => g.items.map((x) => x.index)));
const view = computed(() => commandView(props.items, query.value, group.value, props.limit));
const usable = (i: number) => view.value.shown[i] && !props.items[i].disabled;
const optionId = (i: number) => `${id}-option-${i}`;
const nothing = computed(() => !view.value.shown.some(Boolean));
// The highlight goes back to the first usable item whenever what shows changes.
const restart = () => (active.value = commandStep(order.value, usable, -1, 1));

const service = useMachine(zag.machine, computed(() => ({
  id, dir: dir.value,
  initialFocusEl: () => input.value ?? null,
  onOpenChange: ({ open }: { open: boolean }) => {
    if (!open) return;
    query.value = "";
    group.value = null;
    restart();
  },
})));
const api = computed(() => zag.connect(service, normalizeProps));

const search = (q: string) => {
  query.value = q;
  restart();
};
const narrow = (g: string | null) => {
  group.value = g;
  restart();
  input.value?.focus();
};
const pick = (i: number) => {
  if (i < 0 || props.items[i].disabled) return;
  emit("select", props.items[i].value);
  api.value.setOpen(false);
};
const onKeyDown = (event: KeyboardEvent) => {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    active.value = commandStep(order.value, usable, active.value, event.key === "ArrowDown" ? 1 : -1);
  } else if (event.key === "Enter") {
    event.preventDefault();
    pick(active.value);
  } else if (event.key === "Backspace" && !query.value && group.value !== null) {
    narrow(null);
  }
};
watch(active, (i) => nextTick(() => document.getElementById(optionId(i))?.scrollIntoView({ block: "nearest" })));
const onShortcut = (event: KeyboardEvent) => {
  if (!props.shortcut || event.key.toLowerCase() !== props.shortcut || !(event.metaKey || event.ctrlKey)) return;
  event.preventDefault();
  service.send({ type: "OPEN" });
};
onMounted(() => window.addEventListener("keydown", onShortcut));
onBeforeUnmount(() => window.removeEventListener("keydown", onShortcut));
</script>

<!-- <Command :items="[{ value: '/orders', label: 'Orders', group: 'Pages', description: 'Every order today', icon: ReceiptText }]" filters :limit="3" @select="(to) => router.push(to)" /> -->
<template>
  <!-- Named by its label when it shows one, else by the title (in sr-only text, not aria-label, so the
       name always holds the text on the button); the ⌘K hint is for the eye, aria-keyshortcuts says it. -->
  <button v-bind="api.getTriggerProps()" :aria-keyshortcuts="shortcut ? `Meta+${shortcut.toUpperCase()} Control+${shortcut.toUpperCase()}` : undefined" :class="cn(classes.trigger, props.class)">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
    <span v-if="label" :class="classes.triggerLabel">{{ label }}</span>
    <span v-else class="sr-only">{{ title }}</span>
    <span v-if="shortcut" aria-hidden="true">⌘{{ shortcut.toUpperCase() }}</span>
  </button>
  <Teleport to="body" :disabled="!portal">
  <div :class="classes.layer">
  <div v-bind="api.getBackdropProps()" :class="classes.backdrop" />
  <div v-bind="api.getPositionerProps()" :class="classes.positioner">
    <div v-bind="api.getContentProps()" data-midone="command" :class="classes.content">
      <h2 v-bind="api.getTitleProps()" :class="classes.title">{{ title }}</h2>
      <div :class="classes.search">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
        <input
          ref="input"
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-autocomplete="list"
          :aria-controls="`${id}-list`"
          :aria-activedescendant="active >= 0 ? optionId(active) : undefined"
          autocomplete="off"
          spellcheck="false"
          :placeholder="placeholder"
          :value="query"
          :class="classes.input"
          @input="search(($event.target as HTMLInputElement).value)"
          @keydown="onKeyDown"
        />
        <button type="button" aria-label="Close" :class="classes.close" @click="api.setOpen(false)">esc</button>
      </div>
      <div v-if="filters && labels.length" role="group" aria-label="Search in" :class="classes.filters">
        <button
          v-for="g in labels"
          :key="g"
          type="button"
          :aria-pressed="group === g ? 'true' : 'false'"
          :data-selected="group === g ? '' : undefined"
          :class="classes.filter"
          @mousedown.prevent
          @click="narrow(group === g ? null : g)"
        >
          <component :is="groupIcons[g]" v-if="groupIcons?.[g]" />{{ g }}
        </button>
      </div>
      <div role="listbox" :id="`${id}-list`" :aria-label="title" :class="classes.list">
        <div v-for="(g, gi) in groups" :key="gi" role="group" :hidden="!g.items.some((x) => view.shown[x.index])" :class="classes.group">
          <div v-if="g.label" :class="classes.groupHead">
            <span :class="classes.groupLabel">{{ g.label }}</span>
            <button v-if="limit" type="button" tabindex="-1" :hidden="!view.more[g.label]" :class="classes.seeAll" @mousedown.prevent @click="narrow(g.label)">{{ seeAll }}</button>
          </div>
          <div
            v-for="{ item, index } in g.items"
            :key="index"
            :id="optionId(index)"
            role="option"
            :aria-selected="index === active ? 'true' : 'false'"
            :aria-disabled="item.disabled || undefined"
            :data-highlighted="index === active ? '' : undefined"
            :data-disabled="item.disabled ? '' : undefined"
            :hidden="!view.shown[index]"
            tabindex="-1"
            :class="classes.item"
            @pointermove="!item.disabled && index !== active && (active = index)"
            @mousedown.prevent
            @click="pick(index)"
          >
            <span v-if="item.image || item.icon" :class="classes.media"><img v-if="item.image" :src="item.image" alt="" /><component :is="item.icon" v-else /></span>
            <span :class="classes.text"><span :class="classes.label">{{ item.label }}</span><span v-if="item.description" :class="classes.description">{{ item.description }}</span></span>
            <span v-if="item.hint" :class="classes.hint">{{ item.hint }}</span>
          </div>
        </div>
        <div :hidden="!nothing" :class="classes.empty">{{ empty }}</div>
      </div>
    </div>
  </div>
  </div>
  </Teleport>
</template>
