// Usage limit: how many messages are left in the current window, when it resets, and a lighter
// model to switch to when the heavy one runs low. The reset clock counts down; picking a model
// shows what is left on it.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The plan is demo data.
import { useEffect, useState } from "react";
import { Box } from "../box";
import { Button } from "../button";
import { cn } from "../cn";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  timer: ["M10 2h4", "M12 14l3-3", "M12 22a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"],
  zap: ["M13 2 3 14h9l-1 8 10-12h-9l1-8z"],
  deep: ["M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z", "m6.08 9.5-3.5 1.6a1 1 0 0 0 0 1.81l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9a1 1 0 0 0 0-1.83l-3.5-1.59"],
  auto: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
  swift: ["M13 2 3 14h9l-1 8 10-12h-9l1-8z"],
};
const Icon = ({ name, className }: { name: keyof typeof ICONS; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    {ICONS[name].map((d) => <path key={d} d={d} />)}
  </svg>
);

const CARD = "flex w-full min-w-0 max-w-xs flex-col gap-2 bg-muted/12 from-transparent to-transparent p-2";
const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const MODELS = [
  { id: "deep", name: "Deep", text: "Long, careful answers", left: 12, of: 45 },
  { id: "auto", name: "Auto", text: "Everyday questions", left: 94, of: 150 },
  { id: "swift", name: "Swift", text: "Quick replies", left: 259, of: 400 },
] as const;
const RING = 2 * Math.PI * 26;
const clock = (s: number) => `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export function UsageLimit({ className }: { className?: string }) {
  const [model, setModel] = useState<(typeof MODELS)[number]["id"]>("deep");
  const [reset, setReset] = useState(6129); // seconds until the window resets

  useEffect(() => {
    const timer = setInterval(() => setReset((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  const m = MODELS.find((x) => x.id === model)!;
  return (
    <Box className={cn(CARD, className)}>
      <div className="flex items-center gap-4 px-2 pt-2">
        <div className="relative size-16 shrink-0">
          <svg viewBox="0 0 60 60" className="size-full -rotate-90" aria-hidden="true">
            <circle cx="30" cy="30" r="26" fill="none" strokeWidth="5" className="stroke-muted" />
            <circle cx="30" cy="30" r="26" fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-primary transition-[stroke-dasharray] duration-500" strokeDasharray={`${(m.left / m.of) * RING} ${RING}`} />
          </svg>
          <span className="absolute inset-0 flex flex-col items-center justify-center leading-none">
            <span className="text-lg font-semibold text-foreground tabular-nums">{m.left}</span>
            <span className="mt-0.5 text-[0.625rem] text-muted-foreground">left</span>
          </span>
        </div>
        <div className="min-w-0 leading-tight">
          <p className="text-xs text-muted-foreground">Usage</p>
          <p className="mt-0.5 text-sm font-medium text-foreground">{m.of - m.left} of {m.of} messages</p>
          <p className="mt-1.5 flex w-fit items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5 text-[0.6875rem] text-muted-foreground tabular-nums">
            <Icon name="timer" className="size-3" />
            Resets in {clock(reset)}
          </p>
        </div>
      </div>
      <div className={cn(PANEL, "flex flex-col p-1.5")}>
        <p className="px-2.5 pt-1.5 pb-1 text-xs text-muted-foreground">Switch to a lighter model</p>
        <div role="radiogroup" aria-label="Model" className="flex flex-col">
          {MODELS.map((x) => (
            <button key={x.id} type="button" role="radio" aria-checked={x.id === model} onClick={() => setModel(x.id)} className={cn("flex w-full cursor-pointer items-center gap-3 rounded-item px-2.5 py-2 text-start outline-none focus-visible:ring-3 focus-visible:ring-ring", x.id === model ? "bg-accent" : "hover:bg-accent")}>
              <span className="flex size-7 shrink-0 items-center justify-center rounded-item border border-border bg-muted/40 text-foreground"><Icon name={x.id} className="size-3.5" /></span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block text-sm font-medium text-foreground">{x.name}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{x.text}</span>
              </span>
              <span className="text-xs text-muted-foreground tabular-nums">{x.left} left</span>
              <span className={cn("flex size-4 shrink-0 items-center justify-center rounded-full border", x.id === model ? "border-primary bg-primary" : "border-input")}>
                {x.id === model && <span className="size-1.5 rounded-full bg-primary-foreground" />}
              </span>
            </button>
          ))}
        </div>
        <div className="mt-1 flex items-center justify-between gap-3 border-t border-dashed border-border px-2.5 pt-2.5 pb-1">
          <span className="text-xs text-muted-foreground">Free plan</span>
          <Button size="sm"><Icon name="zap" className="size-3.5" />Upgrade</Button>
        </div>
      </div>
    </Box>
  );
}

export default UsageLimit;
