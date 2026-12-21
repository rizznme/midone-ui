// Effort dial: how hard the assistant should think before it answers. Four stops on a ticked
// track (drag, click or use the arrow keys); under it what the stop means, how long it takes and
// what it costs. A dot marks the stop most people pick.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The levels are demo data.
import { useState } from "react";
import { Box } from "../box";
import { cn } from "../cn";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const INFO = ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 16v-4", "M12 8h.01"];

const CARD = "flex w-full min-w-0 max-w-sm flex-col gap-2 bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))] from-transparent to-transparent p-2";
const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const LEVELS = [
  { name: "Quick", text: "Answers right away", time: "~3 s", cost: "1×" },
  { name: "Balanced", text: "Checks its work once", time: "~15 s", cost: "2×" },
  { name: "Thorough", text: "Reads every source first", time: "~1 min", cost: "4×" },
  { name: "Deepest", text: "Takes as long as it needs", time: "~5 min", cost: "10×" },
];
const PICKED = 2; // the stop most people pick
const TICKS = 13; // four stops, three small ticks between each
const at = (i: number) => `calc(0.625rem + (100% - 1.25rem) * ${i / 3})`; // where stop i sits on the track

export function EffortDial({ className }: { className?: string }) {
  const [level, setLevel] = useState(1);
  const l = LEVELS[level];
  return (
    <Box className={cn(CARD, className)}>
      <div className={cn(PANEL, "flex flex-col gap-4 p-4")}>
        <p className="flex items-center gap-1.5 text-sm font-medium text-foreground">
          Thinking effort
          <span title="More effort gives better answers to hard questions, and takes longer." className="text-muted-foreground">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-3.5">{INFO.map((d) => <path key={d} d={d} />)}</svg>
          </span>
        </p>
        <div className="relative h-7">
          <div className="absolute inset-x-2.5 inset-y-0 flex items-center justify-between" aria-hidden="true">
            {Array.from({ length: TICKS }, (_, i) => (
              <span key={i} className={cn("w-0.5 rounded-full transition-colors", i % 4 === 0 ? "h-4" : "h-2", i <= level * 4 ? "bg-primary" : "bg-border")} />
            ))}
          </div>
          <span aria-hidden="true" className="absolute top-0 flex h-7 w-5 -translate-x-1/2 items-center justify-center rounded-item border border-border bg-card shadow-control transition-[left] duration-200" style={{ left: at(level) }}>
            <span className="h-3.5 w-0.5 rounded-full bg-primary" />
          </span>
          <input type="range" min={0} max={3} step={1} value={level} onChange={(e) => setLevel(Number(e.target.value))} aria-label="Thinking effort" aria-valuetext={l.name} className="peer absolute inset-0 size-full cursor-pointer opacity-0" />
          <span aria-hidden="true" className="pointer-events-none absolute -inset-1 rounded-control peer-focus-visible:ring-3 peer-focus-visible:ring-ring" />
        </div>
        <div className="relative -mt-1 h-4 text-xs" aria-hidden="true">
          {LEVELS.map((x, i) => (
            <button key={x.name} type="button" tabIndex={-1} onClick={() => setLevel(i)} style={i % 3 ? { left: at(i) } : undefined} className={cn("absolute top-0 flex cursor-pointer items-center gap-1 whitespace-nowrap", i === 0 ? "start-0" : i === 3 ? "end-0" : "-translate-x-1/2", i === level ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground")}>
              {x.name}
              {i === PICKED && <span className="size-1 rounded-full bg-primary" />}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4 px-3 pt-1 pb-2">
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-sm font-medium text-foreground">{l.name}</span>
          <span className="mt-0.5 block truncate text-xs text-muted-foreground">{l.text}</span>
        </span>
        <span className="shrink-0 text-end leading-tight">
          <span className="block text-sm font-medium text-foreground tabular-nums">{l.time}</span>
          <span className="mt-0.5 block text-xs text-muted-foreground">Time</span>
        </span>
        <span className="shrink-0 text-end leading-tight">
          <span className="block text-sm font-medium text-foreground tabular-nums">{l.cost}</span>
          <span className="mt-0.5 block text-xs text-muted-foreground">Credits</span>
        </span>
      </div>
    </Box>
  );
}

export default EffortDial;
