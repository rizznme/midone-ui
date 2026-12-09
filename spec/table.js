// Table: rows of data, plain or "boxed" (each row a card), optionally raised like Box.
export const name = "table";

const raise1 = "before:absolute before:inset-x-0 first:before:start-2 last:before:end-2 before:-bottom-2.5 before:-z-1 before:h-2.5 before:border-b before:border-border before:bg-card before:opacity-60 before:shadow-box first:before:rounded-bl-box last:before:rounded-br-box first:before:border-s last:before:border-e dark:before:opacity-100";
export const classes = {
  wrap: "relative w-full overflow-x-auto",
  table: { default: "w-full caption-bottom", boxed: "w-full caption-bottom border-separate" },
  // The gap between boxed rows, wider when they are raised.
  spacing: { none: "border-spacing-y-2.5", single: "border-spacing-y-5", double: "border-spacing-y-7" },
  head: "h-11 px-4 align-middle font-medium whitespace-nowrap text-muted-foreground",
  headRow: { default: "border-b border-border", boxed: "" },
  row: { default: "border-b border-border transition-colors last:border-0 hover:bg-accent", boxed: "" },
  cell: {
    default: "px-4 py-3 align-middle whitespace-nowrap",
    boxed: "relative px-4 py-3 align-middle whitespace-nowrap border-y border-border bg-card bg-linear-to-b from-transparent to-accent first:rounded-s-box first:border-s last:rounded-e-box last:border-e",
  },
  raised: {
    none: "",
    single: raise1,
    double: `${raise1} after:absolute after:inset-x-0 first:after:start-4.5 last:after:end-4.5 after:-bottom-[1.1rem] after:-z-2 after:h-2 after:border-b after:border-border after:bg-card after:opacity-40 after:shadow-box first:after:rounded-bl-box last:after:rounded-br-box first:after:border-s last:after:border-e dark:after:opacity-80`,
  },
  align: { start: "text-start", center: "text-center", end: "text-end" },
};

export const combinations = (c) => [
  ...Object.values(c.align).flatMap((a) => [[c.head, a], [c.cell.default, a], [c.cell.boxed, c.raised.double, a]]),
  ...Object.values(c.spacing).map((s) => [c.table.boxed, s]),
  [c.cell.boxed, c.raised.single], [c.cell.boxed, c.raised.double],
];

export const snippets = (c) => `<!-- table; for "boxed" use the boxed classes on the table and cells, and drop the row borders -->
<div data-midone="table" class="${c.wrap}">
  <table class="${c.table.default}">
    <thead><tr class="${c.headRow.default}"><th class="${c.head}">Order</th><th class="${c.head} ${c.align.end}">Total</th></tr></thead>
    <tbody>
      <tr class="${c.row.default}"><td class="${c.cell.default}">#1304</td><td class="${c.cell.default} ${c.align.end}">$73.90</td></tr>
      <tr class="${c.row.default}"><td class="${c.cell.default}">#1303</td><td class="${c.cell.default} ${c.align.end}">$48.90</td></tr>
    </tbody>
  </table>
</div>`;
