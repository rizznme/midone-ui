<script lang="ts">
export type TableColumn = { key: string; label: string; align?: "start" | "center" | "end" };
</script>

<script setup lang="ts" generic="Row extends Record<string, unknown>">
import { cn } from "./cn";

// @midone-classes table (written by npm run sync from spec/table.js: change them there)
const classes = {
  wrap: "relative w-full overflow-x-auto",
  table: {
    default: "w-full caption-bottom",
    boxed: "w-full caption-bottom border-separate",
  },
  spacing: {
    none: "border-spacing-y-2.5",
    single: "border-spacing-y-5",
    double: "border-spacing-y-7",
  },
  head: "h-11 px-4 align-middle font-medium whitespace-nowrap text-muted-foreground",
  headRow: {
    default: "border-b border-border",
    boxed: "",
  },
  row: {
    default: "border-b border-border transition-colors last:border-0 hover:bg-accent",
    boxed: "",
  },
  cell: {
    default: "px-4 py-3 align-middle whitespace-nowrap",
    boxed: "relative px-4 py-3 align-middle whitespace-nowrap border-y border-border bg-card bg-linear-to-b from-transparent to-accent first:rounded-s-box first:border-s last:rounded-e-box last:border-e",
  },
  raised: {
    none: "",
    single: "before:absolute before:inset-x-0 first:before:start-2 last:before:end-2 before:-bottom-2.5 before:-z-1 before:h-2.5 before:border-b before:border-border before:bg-card before:opacity-60 before:shadow-box first:before:rounded-bl-box last:before:rounded-br-box first:before:border-s last:before:border-e dark:before:opacity-100",
    double: "before:absolute before:inset-x-0 first:before:start-2 last:before:end-2 before:-bottom-2.5 before:-z-1 before:h-2.5 before:border-b before:border-border before:bg-card before:opacity-60 before:shadow-box first:before:rounded-bl-box last:before:rounded-br-box first:before:border-s last:before:border-e dark:before:opacity-100 after:absolute after:inset-x-0 first:after:start-4.5 last:after:end-4.5 after:-bottom-[1.1rem] after:-z-2 after:h-2 after:border-b after:border-border after:bg-card after:opacity-40 after:shadow-box first:after:rounded-bl-box last:after:rounded-br-box first:after:border-s last:after:border-e dark:after:opacity-80",
  },
  align: {
    start: "text-start",
    center: "text-center",
    end: "text-end",
  },
} as const;
// @end

const props = withDefaults(
  defineProps<{ columns: TableColumn[]; rows: Row[]; variant?: "default" | "boxed"; raised?: keyof typeof classes.raised; class?: string }>(),
  { variant: "default", raised: "none" },
);
</script>

<!-- A heading other than its label: <template #head-select><Checkbox ... /></template> -->
<!-- <Table :columns="[{ key: 'id', label: 'Order' }, { key: 'total', label: 'Total', align: 'end' }]" :rows="orders"><template #cell-total="{ row }">{{ money(row.total) }}</template></Table> -->
<template>
  <div data-midone="table" :class="cn(classes.wrap, props.class)">
    <table :class="cn(classes.table[variant], variant === 'boxed' ? classes.spacing[raised] : '')">
      <thead>
        <tr :class="classes.headRow[variant]">
          <th v-for="c in columns" :key="c.key" :class="cn(classes.head, classes.align[c.align ?? 'start'])"><slot :name="`head-${c.key}`" :column="c">{{ c.label }}</slot></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, i) in rows" :key="i" :class="classes.row[variant]">
          <td v-for="c in columns" :key="c.key" :class="cn(classes.cell[variant], variant === 'boxed' && classes.raised[raised], classes.align[c.align ?? 'start'])">
            <slot :name="`cell-${c.key}`" :row="row">{{ String(row[c.key] ?? "") }}</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
