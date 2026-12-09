// Table: rows of data, plain or "boxed" (each row a card), optionally raised like Box.
export const name = "table";

const raise1 = "before:absolute before:inset-x-0 first:before:start-2 last:before:end-2 before:-bottom-2.5 before:-z-1 before:h-2.5 before:border-b before:border-foreground/10 before:bg-background/20 before:opacity-60 before:shadow-md/5 first:before:rounded-bl-xl last:before:rounded-br-xl first:before:border-s last:before:border-e dark:before:bg-foreground/10";
export const classes = {
  wrap: "relative w-full overflow-x-auto",
  table: { default: "w-full caption-bottom", boxed: "w-full caption-bottom border-separate" },
  // The gap between boxed rows, wider when they are raised.
  spacing: { none: "border-spacing-y-2.5", single: "border-spacing-y-5", double: "border-spacing-y-7" },
  head: "h-11 px-4 align-middle font-medium whitespace-nowrap text-foreground/80",
  headRow: { default: "border-b border-foreground/10", boxed: "" },
  row: { default: "border-b border-foreground/10 transition-colors last:border-0 hover:bg-foreground/5", boxed: "" },
  cell: {
    default: "px-4 py-3 align-middle whitespace-nowrap",
    boxed: "relative px-4 py-3 align-middle whitespace-nowrap border-y border-foreground/10 bg-background bg-linear-to-b from-transparent to-foreground/3 first:rounded-s-xl first:border-s last:rounded-e-xl last:border-e dark:to-foreground/5",
  },
  raised: {
    none: "",
    single: raise1,
    double: `${raise1} after:absolute after:inset-x-0 first:after:start-4.5 last:after:end-4.5 after:-bottom-[1.1rem] after:-z-2 after:h-2 after:border-b after:border-foreground/10 after:bg-background/20 after:opacity-40 after:shadow-md/5 first:after:rounded-bl-xl last:after:rounded-br-xl first:after:border-s last:after:border-e dark:after:bg-foreground/10`,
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
