// Streaming table, for plain HTML, Laravel Blade and Django: the assistant builds a table as it
// reads. Rows arrive one by one under a placeholder row, the count says how far it is, and the
// finished table copies as CSV. Build again replays it. Copy the markup from
// streaming-table.html, then start it once:
//
//   import { initStreamingTable } from "./blocks/streaming-table.js";
//   document.querySelectorAll('[data-midone="streaming-table"]').forEach((el) => initStreamingTable(el));
//
// A block: Midone UI components and tokens put together as a piece of a screen. The orders are
// demo data. initStreamingTable returns { destroy }.
import { buttonClass } from "../button.js";

const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const ROWS = [
  { order: "#2087", customer: "Mei Lin", courier: "GoFood", total: "$24.50" },
  { order: "#2088", customer: "Kevin Wu", courier: "Own rider", total: "$13.80" },
  { order: "#2091", customer: "Grace Tan", courier: "GrabFood", total: "$31.20" },
  { order: "#2094", customer: "Tom Becker", courier: "Own rider", total: "$9.90" },
  { order: "#2096", customer: "Hana Suzuki", courier: "GoFood", total: "$18.40" },
  { order: "#2099", customer: "Ayu Lestari", courier: "GrabFood", total: "$42.00" },
];
const COLS = ["Order", "Customer", "Courier", "Total"];
const CELL = "px-3 py-2.5";
const SKELETON = [40, 60, 50, 30];

export function initStreamingTable(root) {
  let shown = 0, copied = false, timer;
  root.innerHTML = `<div class="flex items-center gap-3 px-2 pt-1"><div class="min-w-0 flex-1 leading-tight"><p class="truncate text-sm font-medium text-foreground">Orders to deliver today</p><p aria-live="polite" data-part="count" class="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums"></p></div><span class="flex gap-2"><button type="button" data-midone="button" data-act="again" class="${buttonClass({ size: "sm", look: "text", variant: "ghost" })}">Build again</button><button type="button" data-midone="button" data-act="copy" class="${buttonClass({ size: "sm", look: "outline", variant: "ghost" })}"></button></span></div><div class="${PANEL} overflow-x-auto"><table class="w-full min-w-[26rem] text-sm"><thead><tr class="border-b border-border text-xs text-muted-foreground">${COLS.map((c) => `<th class="${CELL} text-start font-medium last:text-end">${c}</th>`).join("")}</tr></thead><tbody></tbody></table></div>`;
  const body = root.querySelector("tbody");

  const draw = () => {
    const done = shown >= ROWS.length;
    body.innerHTML =
      ROWS.slice(0, shown).map((r) => `<tr class="border-b border-border last:border-0"><td class="${CELL} font-medium text-foreground">${r.order}</td><td class="${CELL} text-foreground">${r.customer}</td><td class="${CELL} text-muted-foreground">${r.courier}</td><td class="${CELL} text-end text-foreground tabular-nums">${r.total}</td></tr>`).join("") +
      (done ? "" : `<tr>${SKELETON.map((w, i) => `<td class="${CELL}"><span class="block h-2 animate-pulse rounded-full bg-muted motion-reduce:animate-none${i === 3 ? " ms-auto" : ""}" style="width: ${w}%"></span></td>`).join("")}</tr>`);
    root.querySelector('[data-part="count"]').innerHTML = `<span class="size-1.5 rounded-full ${done ? "bg-success" : "animate-pulse bg-primary motion-reduce:animate-none"}"></span>${done ? `${ROWS.length} rows` : `${shown} of ${ROWS.length} rows`}`;
    const copy = root.querySelector('[data-act="copy"]');
    copy.textContent = copied ? "Copied" : "Copy as CSV";
    copy.disabled = !done;
    root.querySelector('[data-act="again"]').disabled = !done;
  };
  // A row every 0.7 seconds after a second's start.
  const next = () => {
    clearTimeout(timer);
    if (shown < ROWS.length) timer = setTimeout(() => ((shown += 1), draw(), next()), shown === 0 ? 1000 : 700);
  };

  root.addEventListener("click", (event) => {
    const act = event.target.closest("[data-act]")?.dataset.act;
    if (act === "again") (shown = 0), (copied = false), draw(), next();
    if (act === "copy") {
      const csv = [COLS.join(","), ...ROWS.map((r) => [r.order, r.customer, r.courier, r.total].join(","))].join("\n");
      navigator.clipboard?.writeText(csv).catch(() => {});
      copied = true;
      draw();
    }
  });
  draw();
  next();
  return { destroy: () => clearTimeout(timer) };
}
