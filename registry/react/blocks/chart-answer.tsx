// Chart answer: a question about the café's numbers, answered with a chart. The assistant runs
// its query, then writes the answer and draws the weeks as bars; follow-up questions sit under
// it. Ask again replays it.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The numbers are demo data.
import { useEffect, useState } from "react";
import { Box } from "../box";
import { Button } from "../button";
import { cn } from "../cn";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  sparkles: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
  check: ["M20 6 9 17l-5-5"],
};
const Icon = ({ name, className }: { name: keyof typeof ICONS; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    {ICONS[name].map((d) => <path key={d} d={d} />)}
  </svg>
);

const CARD = "flex w-full min-w-0 max-w-md flex-col gap-2 bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))] from-transparent to-transparent p-2";
const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const QUESTION = "How did GoFood orders move in November?";
const ANSWER = "GoFood orders rose 18% to 1,284. Week 4 was the busiest, with the new winter drinks.";
const WEEKS = [
  { label: "Week 1", orders: 268 },
  { label: "Week 2", orders: 301 },
  { label: "Week 3", orders: 322 },
  { label: "Week 4", orders: 393 },
];
const MAX = Math.max(...WEEKS.map((w) => w.orders));
const FOLLOW = ["Compare with GrabFood", "Show it by day"];

export function ChartAnswer({ className }: { className?: string }) {
  const [step, setStep] = useState(0); // 0 querying, 1 answered, 2 drawn

  useEffect(() => {
    if (step >= 2) return;
    const timer = setTimeout(() => setStep(step + 1), step === 0 ? 1600 : 500);
    return () => clearTimeout(timer);
  }, [step]);

  return (
    <Box className={cn(CARD, className)}>
      <div className={cn(PANEL, "flex flex-col gap-4 p-4")}>
        <div className="flex items-start justify-end gap-2">
          <p className="rounded-box rounded-tr-item bg-muted px-3 py-2 text-sm text-foreground">{QUESTION}</p>
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-[0.625rem] font-medium text-primary-foreground">RP</span>
        </div>
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          {step === 0 ? <span className="size-3.5 animate-spin rounded-full border-2 border-primary/20 border-t-primary motion-reduce:animate-none" /> : <Icon name="check" className="size-3.5 text-success" />}
          {step === 0 ? "Reading November's orders…" : "Read 1,284 orders from November"}
        </p>
        {step === 0 ? (
          <div className="flex flex-col gap-2">
            {[72, 48].map((w) => <span key={w} className="h-2 animate-pulse rounded-full bg-muted motion-reduce:animate-none" style={{ width: `${w}%` }} />)}
          </div>
        ) : (
          <p className="text-sm leading-relaxed text-foreground">{ANSWER}</p>
        )}
        <div className="flex h-40 items-end gap-3 border-b border-border pb-px" role="img" aria-label={`GoFood orders by week: ${WEEKS.map((w) => `${w.label} ${w.orders}`).join(", ")}`}>
          {WEEKS.map((w) => (
            <div key={w.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
              <span className={cn("text-xs text-muted-foreground tabular-nums transition-opacity", step < 2 && "opacity-0")}>{w.orders}</span>
              <span className="w-full rounded-t-item border border-b-0 border-primary/90 bg-primary/40 transition-[height] duration-500" style={{ height: step < 2 ? "0%" : `${(w.orders / MAX) * 78}%` }} />
            </div>
          ))}
        </div>
        <div className="-mt-2 flex gap-3">
          {WEEKS.map((w) => <span key={w.label} className="flex-1 text-center text-xs text-muted-foreground">{w.label}</span>)}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {FOLLOW.map((f) => (
            <span key={f} className={cn("flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-xs text-foreground", step < 2 && "invisible")}>
              <Icon name="sparkles" className="size-3 text-primary" />
              {f}
            </span>
          ))}
          <span className="flex-1" />
          <Button size="sm" look="text" variant="ghost" disabled={step < 2} onClick={() => setStep(0)}>Ask again</Button>
        </div>
      </div>
    </Box>
  );
}

export default ChartAnswer;
