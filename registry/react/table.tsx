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
  head: "h-11 px-4 align-middle font-medium whitespace-nowrap text-foreground/80",
  headRow: {
    default: "border-b border-foreground/10",
    boxed: "",
  },
  row: {
    default: "border-b border-foreground/10 transition-colors last:border-0 hover:bg-foreground/5",
    boxed: "",
  },
  cell: {
    default: "px-4 py-3 align-middle whitespace-nowrap",
    boxed: "relative px-4 py-3 align-middle whitespace-nowrap border-y border-foreground/10 bg-background bg-linear-to-b from-transparent to-foreground/3 first:rounded-s-xl first:border-s last:rounded-e-xl last:border-e dark:to-foreground/5",
  },
  raised: {
    none: "",
    single: "before:absolute before:inset-x-0 first:before:start-2 last:before:end-2 before:-bottom-2.5 before:-z-1 before:h-2.5 before:border-b before:border-foreground/10 before:bg-background/20 before:opacity-60 before:shadow-md/5 first:before:rounded-bl-xl last:before:rounded-br-xl first:before:border-s last:before:border-e dark:before:bg-foreground/10",
    double: "before:absolute before:inset-x-0 first:before:start-2 last:before:end-2 before:-bottom-2.5 before:-z-1 before:h-2.5 before:border-b before:border-foreground/10 before:bg-background/20 before:opacity-60 before:shadow-md/5 first:before:rounded-bl-xl last:before:rounded-br-xl first:before:border-s last:before:border-e dark:before:bg-foreground/10 after:absolute after:inset-x-0 first:after:start-4.5 last:after:end-4.5 after:-bottom-[1.1rem] after:-z-2 after:h-2 after:border-b after:border-foreground/10 after:bg-background/20 after:opacity-40 after:shadow-md/5 first:after:rounded-bl-xl last:after:rounded-br-xl first:after:border-s last:after:border-e dark:after:bg-foreground/10",
  },
  align: {
    start: "text-start",
    center: "text-center",
    end: "text-end",
  },
} as const;
// @end

export type TableColumn<Row> = { key: string; label: string; align?: keyof typeof classes.align; render?: (row: Row) => ReactNode };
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
            {columns.map((c) => <th key={c.key} className={cn(classes.head, classes.align[c.align ?? "start"])}>{c.label}</th>)}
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
