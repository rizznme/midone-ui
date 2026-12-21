// Connect apps: the assistant's prompt box, with a strip under it that offers to connect the
// café's apps. Connect links them one by one along a line drawn across the top of the box;
// the × puts the strip away.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The apps are demo data.
import { useEffect, useState } from "react";
import { Button } from "../button";
import { cn } from "../cn";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  plus: ["M5 12h14", "M12 5v14"],
  cube: ["M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z", "m3.3 7 8.7 5 8.7-5", "M12 22V12"],
  chevron: ["m6 9 6 6 6-6"],
  mic: ["M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", "M19 10v2a7 7 0 0 1-14 0v-2", "M12 19v3"],
  up: ["m5 12 7-7 7 7", "M12 19V5"],
  x: ["M18 6 6 18", "m6 6 12 12"],
  check: ["M20 6 9 17l-5-5"],
};
const Icon = ({ name, className }: { name: keyof typeof ICONS; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    {ICONS[name].map((d) => <path key={d} d={d} />)}
  </svg>
);

// A round icon button drawn with the tokens (the same in every stack).
const ROUND = "inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring disabled:cursor-default disabled:opacity-50";

const APPS = [
  { name: "WhatsApp", letter: "W", tone: "bg-success text-success-foreground" },
  { name: "GoFood", letter: "G", tone: "bg-danger text-danger-foreground" },
  { name: "Google Sheets", letter: "S", tone: "bg-primary text-primary-foreground" },
  { name: "Instagram", letter: "I", tone: "bg-pending text-pending-foreground" },
];

export function ConnectApps({ className }: { className?: string }) {
  const [text, setText] = useState("");
  // How many apps are linked; null before Connect is pressed.
  const [linked, setLinked] = useState<number | null>(null);
  const [open, setOpen] = useState(true);

  // Connect links one app every half second, then stops.
  useEffect(() => {
    if (linked === null || linked >= APPS.length) return;
    const timer = setTimeout(() => setLinked(linked + 1), 500);
    return () => clearTimeout(timer);
  }, [linked]);

  const done = linked === APPS.length;
  const message = linked === null ? `Connect ${APPS[0].name}, ${APPS[1].name} and ${APPS.length - 2} more` : done ? `${APPS.length} apps connected` : `Connecting ${APPS[linked].name}…`;

  return (
    <div className={cn("flex w-full min-w-0 max-w-lg flex-col", className)}>
      <div className="relative overflow-hidden rounded-box border border-border bg-card shadow-box">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 origin-left bg-primary transition-transform duration-500" style={{ transform: `scaleX(${(linked ?? 0) / APPS.length})` }} />
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={2} aria-label="Message" placeholder="Ask the café assistant, or @ an agent" className="block w-full resize-none bg-transparent px-4 pt-3.5 text-sm text-foreground outline-none placeholder:text-muted-foreground" />
        <div className="flex items-center gap-1.5 px-3 pb-3">
          <button type="button" aria-label="Attach" className={ROUND}><Icon name="plus" className="size-4" /></button>
          <button type="button" className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-control px-2.5 text-xs text-foreground outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring">
            <Icon name="cube" className="size-3.5" />Auto<Icon name="chevron" className="size-3.5 text-muted-foreground" />
          </button>
          <span className="flex-1" />
          <button type="button" aria-label="Talk" className={ROUND}><Icon name="mic" className="size-4" /></button>
          <button type="button" aria-label="Send" disabled={!text.trim()} onClick={() => setText("")} className={cn(ROUND, text.trim() && "border-primary bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground")}>
            <Icon name="up" className="size-4" />
          </button>
        </div>
      </div>
      {open && (
        <div className="mx-3 flex items-center gap-3 rounded-b-box border border-t-0 border-border bg-[color-mix(in_oklab,var(--color-card)_96%,var(--color-foreground))] py-2 ps-3 pe-2 text-xs">
          <span className="flex shrink-0">
            {APPS.map((app, i) => (
              <span key={app.name} title={app.name} className={cn("relative -ms-1 flex size-5 items-center justify-center rounded-full text-[0.625rem] font-semibold ring-2 ring-card first:ms-0", app.tone)}>
                {app.letter}
                {linked !== null && i < linked && (
                  <span className="absolute -end-1 -bottom-1 flex size-3 items-center justify-center rounded-full bg-success text-success-foreground ring-2 ring-card"><Icon name="check" className="size-2" /></span>
                )}
              </span>
            ))}
          </span>
          <span aria-live="polite" className="min-w-0 flex-1 truncate text-muted-foreground">{message}</span>
          {linked === null && (
            <Button size="sm" look="text" variant="ghost" onClick={() => setLinked(0)}>Connect apps</Button>
          )}
          <button type="button" aria-label="Hide" onClick={() => setOpen(false)} className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring">
            <Icon name="x" className="size-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

export default ConnectApps;
