<script setup lang="ts">
import * as zag from "@zag-js/dialog";
import { normalizeProps, useMachine } from "@zag-js/vue";
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from "vue";
import { cn } from "./cn";
import { commandGroups, commandMatches, commandStep, type CommandItem } from "./command-core";

// @midone-classes command (written by npm run sync from spec/command.js: change them there)
const classes = {
  trigger: "flex h-9 cursor-pointer items-center gap-2.5 rounded-full border border-border bg-card px-3.5 text-sm text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
  layer: "contents",
  backdrop: "fixed inset-0 z-70 bg-overlay backdrop-blur-xs data-[state=open]:animate-in data-[state=open]:fade-in-0",
  positioner: "fixed inset-0 z-70 flex items-start justify-center px-4 pt-[12vh]",
  content: "w-full max-w-lg overflow-hidden rounded-box border border-border bg-popover shadow-popup outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
  title: "sr-only",
  search: "flex items-center gap-2.5 border-b border-border px-4 text-muted-foreground [&>svg]:size-4 [&>svg]:shrink-0",
  input: "h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground",
  list: "max-h-80 scroll-py-1.5 overflow-y-auto p-1.5",
  groupLabel: "px-2.5 pt-2 pb-1 text-xs font-medium text-muted-foreground",
  item: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
  hint: "ms-auto truncate ps-4 text-xs text-muted-foreground",
  empty: "px-2.5 py-8 text-center text-muted-foreground",
} as const;
// @end

export type { CommandItem };
const props = withDefaults(
  defineProps<{
    items: CommandItem[];
    placeholder?: string;
    /** Read out to screen readers as the palette's name. */
    title?: string;
    /** Shown when nothing matches. */
    empty?: string;
    /** The letter that opens it with ⌘ or Ctrl; false for none. */
    shortcut?: string | false;
    /** The palette goes to the end of <body> (true), or stays where it is written. */
    portal?: boolean;
    class?: string;
  }>(),
  { placeholder: "Search...", title: "Search", empty: "Nothing found.", shortcut: "k", portal: true },
);
const emit = defineEmits<{ select: [value: string] }>();

const id = useId()!;
const query = ref("");
const active = ref(-1);
const input = ref<HTMLInputElement>();
const groups = computed(() => commandGroups(props.items));
const order = computed(() => groups.value.flatMap((g) => g.items.map((x) => x.index)));
const usableFor = (q: string) => (i: number) => commandMatches(props.items[i], q) && !props.items[i].disabled;
const optionId = (i: number) => `${id}-option-${i}`;
const nothing = computed(() => !props.items.some((it) => commandMatches(it, query.value)));

const service = useMachine(zag.machine, computed(() => ({
  id,
  initialFocusEl: () => input.value ?? null,
  onOpenChange: ({ open }: { open: boolean }) => {
    if (!open) return;
    query.value = "";
    active.value = commandStep(order.value, usableFor(""), -1, 1);
  },
})));
const api = computed(() => zag.connect(service, normalizeProps));

const search = (q: string) => {
  query.value = q;
  active.value = commandStep(order.value, usableFor(q), -1, 1);
};
const pick = (i: number) => {
  if (i < 0 || props.items[i].disabled) return;
  emit("select", props.items[i].value);
  api.value.setOpen(false);
};
const onKeyDown = (event: KeyboardEvent) => {
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    active.value = commandStep(order.value, usableFor(query.value), active.value, event.key === "ArrowDown" ? 1 : -1);
  } else if (event.key === "Enter") {
    event.preventDefault();
    pick(active.value);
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

<!-- <Command :items="[{ value: '/orders', label: 'Orders', group: 'Pages', hint: '/orders' }]" @select="(to) => router.push(to)" /> -->
<template>
  <button v-bind="api.getTriggerProps()" :aria-label="title" :class="cn(classes.trigger, props.class)">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
    <span v-if="shortcut">⌘{{ shortcut.toUpperCase() }}</span>
  </button>
  <Teleport to="body" :disabled="!portal">
  <div :class="classes.layer">
  <div v-bind="api.getBackdropProps()" :class="classes.backdrop" />
  <div v-bind="api.getPositionerProps()" :class="classes.positioner">
    <div v-bind="api.getContentProps()" data-midone="command" :class="classes.content">
      <h2 v-bind="api.getTitleProps()" :class="classes.title">{{ title }}</h2>
      <div :class="classes.search">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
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
      </div>
      <div role="listbox" :id="`${id}-list`" :aria-label="title" :class="classes.list">
        <div v-for="(g, gi) in groups" :key="gi" role="group" :hidden="!g.items.some((x) => commandMatches(x.item, query))">
          <div v-if="g.label" :class="classes.groupLabel">{{ g.label }}</div>
          <div
            v-for="{ item, index } in g.items"
            :key="index"
            :id="optionId(index)"
            role="option"
            :aria-selected="index === active ? 'true' : 'false'"
            :aria-disabled="item.disabled || undefined"
            :data-highlighted="index === active ? '' : undefined"
            :data-disabled="item.disabled ? '' : undefined"
            :hidden="!commandMatches(item, query)"
            tabindex="-1"
            :class="classes.item"
            @pointermove="!item.disabled && index !== active && (active = index)"
            @mousedown.prevent
            @click="pick(index)"
          >
            {{ item.label }}<span v-if="item.hint" :class="classes.hint">{{ item.hint }}</span>
          </div>
        </div>
        <div :hidden="!nothing" :class="classes.empty">{{ empty }}</div>
      </div>
    </div>
  </div>
  </div>
  </Teleport>
</template>
