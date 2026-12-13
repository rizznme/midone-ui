// Prompt improver: write a few words, and Improve turns them into a fuller prompt, written into
// the box as you watch. Undo brings your own words back.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The improved prompt is demo data.
import { useEffect, useState } from "react";
import { Button } from "../button";
import { cn } from "../cn";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const SPARKLES = ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"];

const START = "flyer for the winter menu";
const IMPROVED =
  "Design an A5 flyer for Midone Café's winter menu. Lead with the cold brew tonic and the caramel latte, list the four new drinks with their prices, and keep the café's warm, simple look. Add the Braga address and opening hours at the bottom, and leave room for a QR code to the menu.";

export function PromptImprover({ className }: { className?: string }) {
  const [text, setText] = useState(START);
  const [before, setBefore] = useState<string | null>(null); // your words while improving
  const [written, setWritten] = useState(0);

  // The better prompt is written in, four characters at a time.
  useEffect(() => {
    if (before === null || written >= IMPROVED.length) return;
    const timer = setTimeout(() => {
      const next = Math.min(IMPROVED.length, written + 4);
      setWritten(next);
      setText(IMPROVED.slice(0, next));
    }, 30);
    return () => clearTimeout(timer);
  }, [before, written]);

  const writing = before !== null && written < IMPROVED.length;
  return (
    <div className={cn("flex w-full min-w-0 max-w-lg flex-col rounded-box border border-border bg-card shadow-box", className)}>
      <textarea value={text} readOnly={writing} onChange={(e) => (setText(e.target.value), setBefore(null), setWritten(0))} rows={5} aria-label="Prompt" placeholder="Describe what you want" className="block w-full resize-none bg-transparent px-4 pt-3.5 text-sm leading-relaxed text-foreground outline-none placeholder:text-muted-foreground" />
      <div className="flex items-center gap-2 px-3 pt-1 pb-3">
        <span className="min-w-0 flex-1 truncate ps-1 text-xs text-muted-foreground">{writing ? "Improving…" : before !== null ? "Improved: more to go on" : "A few words is enough"}</span>
        {before !== null && !writing && (
          <Button size="sm" look="text" variant="ghost" onClick={() => (setText(before), setBefore(null), setWritten(0))}>Undo</Button>
        )}
        <Button size="sm" look="outline" variant="ghost" disabled={!text.trim() || before !== null} onClick={() => (setBefore(text), setWritten(0))}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-primary">{SPARKLES.map((d) => <path key={d} d={d} />)}</svg>
          Improve
        </Button>
      </div>
    </div>
  );
}

export default PromptImprover;
