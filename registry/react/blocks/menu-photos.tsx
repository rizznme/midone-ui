// Menu photos: the assistant draws four pictures for the new winter drinks. Each tile counts up
// as it is made, then shows its drink; pick the one that goes on the menu. Make again starts over.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The pictures are demo data.
import { useEffect, useState } from "react";
import { Box } from "../box";
import { Button } from "../button";
import { cn } from "../cn";
import { Illustration } from "../illustration";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  image: ["M3 3h18v18H3z", "M9 9h.01", "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"],
  check: ["M20 6 9 17l-5-5"],
};
const Icon = ({ name, className }: { name: keyof typeof ICONS; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    {ICONS[name].map((d) => <path key={d} d={d} />)}
  </svg>
);

const CARD = "flex w-full min-w-0 max-w-lg flex-col gap-2 bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))] from-transparent to-transparent p-2";
const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const PROMPT = "Four winter drinks for the Braga menu: flat, bright, on a warm table.";
// Each picture, and how many percent it gains in a tenth of a second.
const PICTURES = [
  { dish: "coldbrew", label: "Cold brew tonic", speed: 3 },
  { dish: "latte", label: "Caramel latte", speed: 2 },
  { dish: "milkshake", label: "Mocha shake", speed: 4 },
  { dish: "tea", label: "Ginger tea", speed: 2.5 },
] as const;

export function MenuPhotos({ className }: { className?: string }) {
  const [tick, setTick] = useState(0); // tenths of a second since it started
  const [picked, setPicked] = useState<number | null>(null);

  const progress = PICTURES.map((p) => Math.min(100, Math.floor(tick * p.speed)));
  const ready = progress.filter((p) => p === 100).length;
  useEffect(() => {
    if (ready === PICTURES.length) return;
    const timer = setTimeout(() => setTick(tick + 1), 100);
    return () => clearTimeout(timer);
  }, [tick, ready]);

  return (
    <Box className={cn(CARD, className)}>
      <div className="flex items-center gap-3 px-2 pt-1">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-control border border-border bg-card text-foreground"><Icon name="image" className="size-4" /></span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="text-sm font-medium text-foreground">Menu photos</p>
          <p className="mt-0.5 text-xs text-muted-foreground">Square · 4 pictures</p>
        </div>
        <span aria-live="polite" className="shrink-0 text-xs text-muted-foreground tabular-nums">{ready} of {PICTURES.length} ready</span>
      </div>
      <div className={cn(PANEL, "flex flex-col gap-3 p-3")}>
        <p className="text-sm text-foreground">{PROMPT}</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {PICTURES.map((p, i) =>
            progress[i] < 100 ? (
              <div key={p.dish} className="relative aspect-square animate-pulse rounded-control bg-muted motion-reduce:animate-none">
                <span className="absolute start-1.5 top-1.5 rounded-full bg-card px-1.5 py-0.5 text-[0.6875rem] font-medium text-foreground tabular-nums shadow-control">{progress[i]}%</span>
              </div>
            ) : (
              <button key={p.dish} type="button" aria-pressed={picked === i} aria-label={`Use ${p.label}`} onClick={() => setPicked(i)} className="group relative cursor-pointer rounded-control outline-none focus-visible:ring-3 focus-visible:ring-ring">
                <Illustration name={p.dish} label={p.label} className="size-auto w-full" />
                {picked === i && <span className="absolute end-1.5 top-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-card"><Icon name="check" className="size-3" /></span>}
              </button>
            ),
          )}
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-dashed border-border pt-3">
          <span className="truncate text-xs text-muted-foreground">{picked === null ? (ready === PICTURES.length ? "Pick one for the menu" : "Drawing…") : `${PICTURES[picked].label} goes on the menu`}</span>
          <Button size="sm" look="outline" variant="ghost" disabled={ready < PICTURES.length} onClick={() => (setTick(0), setPicked(null))}>Make again</Button>
        </div>
      </div>
    </Box>
  );
}

export default MenuPhotos;
