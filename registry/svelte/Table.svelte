<script lang="ts" generics="Row extends Record<string, unknown>">
  import type { Snippet } from "svelte";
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

  type TableColumn = { key: string; label: string; align?: keyof typeof classes.align };
  type Props = {
    columns: TableColumn[];
    rows: Row[];
    variant?: "default" | "boxed";
    raised?: keyof typeof classes.raised;
    /** How a cell shows, when not as text: {#snippet cell(row, key)}...{/snippet} */
    cell?: Snippet<[Row, string]>;
    /** A heading other than its label: {#snippet head(key, label)}...{/snippet} */
    head?: Snippet<[string, string]>;
    class?: string;
  };
  let { columns, rows, variant = "default", raised = "none", cell, head, class: className = "" }: Props = $props();
</script>

<!-- <Table columns={[{ key: "id", label: "Order" }, { key: "total", label: "Total", align: "end" }]} rows={orders} /> -->
<div data-midone="table" class={cn(classes.wrap, className)}>
  <table class={cn(classes.table[variant], variant === "boxed" ? classes.spacing[raised] : "")}>
    <thead>
      <tr class={classes.headRow[variant]}>
        {#each columns as c (c.key)}<th class={cn(classes.head, classes.align[c.align ?? "start"])}>{#if head}{@render head(c.key, c.label)}{:else}{c.label}{/if}</th>{/each}
      </tr>
    </thead>
    <tbody>
      {#each rows as row, i (i)}
        <tr class={classes.row[variant]}>
          {#each columns as c (c.key)}
            <td class={cn(classes.cell[variant], variant === "boxed" && classes.raised[raised], classes.align[c.align ?? "start"])}>
              {#if cell}{@render cell(row, c.key)}{:else}{String(row[c.key] ?? "")}{/if}
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
