// Streaming table: the assistant builds a table as it reads. Rows arrive one by one under a
// placeholder row, the count says how far it is, and the finished table copies as CSV.
// Build again replays it.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The orders are demo data.
import { useEffect, useState } from "react";
import { Box } from "../box";
import { Button } from "../button";
import { cn } from "../cn";

const CARD = "flex w-full min-w-0 max-w-lg flex-col gap-2 bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))] from-transparent to-transparent p-2";
const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const ROWS = [
  { order: "#2087", customer: "Mei Lin", courier: "GoFood", total: "$24.50" },
  { order: "#2088", customer: "Kevin Wu", courier: "Own rider", total: "$13.80" },
  { order: "#2091", customer: "Grace Tan", courier: "GrabFood", total: "$31.20" },
  { order: "#2094", customer: "Tom Becker", courier: "Own rider", total: "$9.90" },
  { order: "#2096", customer: "Hana Suzuki", courier: "GoFood", total: "$18.40" },
  { order: "#2099", customer: "Ayu Lestari", courier: "GrabFood", total: "$42.00" },
];
const COLS = ["Order", "Customer", "Courier", "Total"] as const;
const CELL = "px-3 py-2.5";

export function StreamingTable({ className }: { className?: string }) {
  const [shown, setShown] = useState(0);
  const [copied, setCopied] = useState(false);

  // A row every 0.7 seconds after a second's start.
  useEffect(() => {
    if (shown >= ROWS.length) return;
    const timer = setTimeout(() => setShown(shown + 1), shown === 0 ? 1000 : 700);
    return () => clearTimeout(timer);
  }, [shown]);

  const done = shown >= ROWS.length;
  const copy = () => {
    const csv = [COLS.join(","), ...ROWS.map((r) => [r.order, r.customer, r.courier, r.total].join(","))].join("\n");
    navigator.clipboard?.writeText(csv).catch(() => {});
    setCopied(true);
  };

  return (
    <Box className={cn(CARD, className)}>
      <div className="flex items-center gap-3 px-2 pt-1">
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-sm font-medium text-foreground">Orders to deliver today</p>
          <p aria-live="polite" className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums">
            <span className={cn("size-1.5 rounded-full", done ? "bg-success" : "animate-pulse bg-primary motion-reduce:animate-none")} />
            {done ? `${ROWS.length} rows` : `${shown} of ${ROWS.length} rows`}
          </p>
        </div>
        <span className="flex gap-2">
          <Button size="sm" look="text" variant="ghost" disabled={!done} onClick={() => (setShown(0), setCopied(false))}>Build again</Button>
          <Button size="sm" look="outline" variant="ghost" disabled={!done} onClick={copy}>{copied ? "Copied" : "Copy as CSV"}</Button>
        </span>
      </div>
      <div className={cn(PANEL, "overflow-x-auto")}>
        <table className="w-full min-w-[26rem] text-sm">
          <thead>
            <tr className="border-b border-border text-xs text-muted-foreground">
              {COLS.map((c) => <th key={c} className={cn(CELL, "text-start font-medium last:text-end")}>{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {ROWS.slice(0, shown).map((r) => (
              <tr key={r.order} className="border-b border-border last:border-0">
                <td className={cn(CELL, "font-medium text-foreground")}>{r.order}</td>
                <td className={cn(CELL, "text-foreground")}>{r.customer}</td>
                <td className={cn(CELL, "text-muted-foreground")}>{r.courier}</td>
                <td className={cn(CELL, "text-end text-foreground tabular-nums")}>{r.total}</td>
              </tr>
            ))}
            {!done && (
              <tr>
                {[40, 60, 50, 30].map((w, i) => (
                  <td key={i} className={CELL}><span className={cn("block h-2 animate-pulse rounded-full bg-muted motion-reduce:animate-none", i === 3 && "ms-auto")} style={{ width: `${w}%` }} /></td>
                ))}
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Box>
  );
}

export default StreamingTable;
