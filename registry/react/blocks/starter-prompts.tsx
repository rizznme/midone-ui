// Starter prompts: what to ask when the chat is empty. Two quick chips and two cards come in one
// after another; picking one sends it, and Back brings the suggestions again.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The prompts are demo data.
import { useEffect, useState } from "react";
import { Button } from "../button";
import { cn } from "../cn";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  search: ["m21 21-4.34-4.34", "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"],
  mail: ["m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"],
  chart: ["M3 3v16a2 2 0 0 0 2 2h16", "M18 17V9", "M13 17V5", "M8 17v-3"],
  calendar: ["M8 2v4", "M16 2v4", "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "M3 10h18", "M8 14h.01", "M12 14h.01", "M16 14h.01", "M8 18h.01", "M12 18h.01", "M16 18h.01"],
};
const Icon = ({ name, className }: { name: keyof typeof ICONS; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    {ICONS[name].map((d) => <path key={d} d={d} />)}
  </svg>
);

const CHIPS = [
  { icon: "search", text: "Show what's running low" },
  { icon: "mail", text: "Write to Kopi Pagi about the late order" },
] as const;
const CARDS = [
  { icon: "chart", text: "Sum up this week's sales", note: "Best sellers and the slow days" },
  { icon: "calendar", text: "Plan Saturday's shifts", note: "Who is free and the busy hours" },
] as const;
const IN = "transition-[opacity,translate] duration-300 motion-reduce:transition-none";

export function StarterPrompts({ className }: { className?: string }) {
  const [shown, setShown] = useState(0); // suggestions in
  const [sent, setSent] = useState<string | null>(null);

  // One suggestion every 120 ms.
  useEffect(() => {
    if (sent !== null || shown >= CHIPS.length + CARDS.length) return;
    const timer = setTimeout(() => setShown(shown + 1), shown === 0 ? 200 : 120);
    return () => clearTimeout(timer);
  }, [shown, sent]);

  const reveal = (i: number) => (i < shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1.5");
  return (
    <div className={cn("flex min-h-56 w-full min-w-0 max-w-xl flex-col justify-center gap-3", className)}>
      {sent === null ? (
        <>
          <p className="text-sm text-muted-foreground">Good morning, Rina. What should we start with?</p>
          <div className="flex flex-wrap gap-2">
            {CHIPS.map((c, i) => (
              <button key={c.text} type="button" onClick={() => setSent(c.text)} className={cn("flex h-8 min-w-0 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-3 text-sm text-foreground shadow-control outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring", IN, reveal(i))}>
                <Icon name={c.icon} className="size-3.5 shrink-0 text-muted-foreground" />
                <span className="truncate">{c.text}</span>
              </button>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {CARDS.map((c, i) => (
              <button key={c.text} type="button" onClick={() => setSent(c.text)} className={cn("flex cursor-pointer flex-col items-start gap-3 rounded-box border border-border bg-card p-4 text-start shadow-box outline-none hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-ring", IN, reveal(CHIPS.length + i))}>
                <span className="flex size-9 items-center justify-center rounded-control bg-primary/10 text-primary"><Icon name={c.icon} className="size-4" /></span>
                <span className="leading-tight">
                  <span className="block text-sm font-medium text-foreground">{c.text}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{c.note}</span>
                </span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="ms-auto max-w-[85%] rounded-box rounded-tr-item bg-primary px-3.5 py-2 text-sm text-primary-foreground">{sent}</p>
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="size-1.5 animate-pulse rounded-full bg-primary motion-reduce:animate-none" />
            The assistant is on it
          </p>
          <Button size="sm" look="text" variant="ghost" className="self-start" onClick={() => (setSent(null), setShown(0))}>Back to suggestions</Button>
        </>
      )}
    </div>
  );
}

export default StarterPrompts;
