import type { ReactNode } from "react";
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

export type TableColumn<Row> = {
  key: string;
  label: string;
  align?: keyof typeof classes.align;
  render?: (row: Row) => ReactNode;
  /** The column's heading, when not its label as text (a select-all checkbox). */
  head?: () => ReactNode;
};
export type TableProps<Row> = {
  columns: TableColumn<Row>[];
  rows: Row[];
  /** "boxed": each row a card. */
  variant?: "default" | "boxed";
  /** Boxed rows only: one or two layers under each row, like Box. */
  raised?: keyof typeof classes.raised;
  rowKey?: (row: Row, index: number) => string | number;
  className?: string;
};

/** <Table columns={[{ key: "id", label: "Order" }, { key: "total", label: "Total", align: "end", render: (o) => money(o.total) }]} rows={orders} /> */
export function Table<Row extends Record<string, unknown>>({ columns, rows, variant = "default", raised = "none", rowKey, className }: TableProps<Row>) {
  const boxed = variant === "boxed";
  const spacing = boxed ? classes.spacing[raised] : "";
  return (
    <div data-midone="table" className={cn(classes.wrap, className)}>
      <table className={cn(classes.table[variant], spacing)}>
        <thead>
          <tr className={classes.headRow[variant]}>
            {columns.map((c) => <th key={c.key} className={cn(classes.head, classes.align[c.align ?? "start"])}>{c.head ? c.head() : c.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={rowKey ? rowKey(row, i) : i} className={classes.row[variant]}>
              {columns.map((c) => (
                <td key={c.key} className={cn(classes.cell[variant], boxed && classes.raised[raised], classes.align[c.align ?? "start"])}>
                  {c.render ? c.render(row) : String(row[c.key] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
