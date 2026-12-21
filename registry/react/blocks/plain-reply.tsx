// Plain reply: a stiff reply to a customer, rewritten in plain words a phrase at a time. Each
// stiff phrase fades out and its plain one comes in, marked; Show original brings back the
// first draft, and Rewrite again replays it.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The reply is demo data.
import { useEffect, useState } from "react";
import { Box } from "../box";
import { Button } from "../button";
import { cn } from "../cn";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const SPARKLES = ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"];

const CARD = "flex w-full min-w-0 max-w-md flex-col gap-2 bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))] from-transparent to-transparent p-2";
const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
// The reply, in pieces: plain text, or a stiff phrase with its plain one.
const REPLY: (string | [string, string])[] = [
  ["We regret to inform you that", "Sorry,"],
  " your refund ",
  ["cannot be processed until", "goes out as soon as"],
  " the cups ",
  ["have been received at", "reach"],
  " our Braga café. ",
  ["Please utilize", "Please use"],
  " the courier label in this email. Refunds ",
  ["are typically disbursed within", "usually arrive in"],
  " 3 to 5 working days.",
];
const EDITS = REPLY.filter((p) => typeof p !== "string").length;

export function PlainReply({ className }: { className?: string }) {
  const [done, setDone] = useState(0); // edits made so far
  const [original, setOriginal] = useState(false);

  // One edit every 0.8 seconds, after a second's pause.
  useEffect(() => {
    if (done >= EDITS) return;
    const timer = setTimeout(() => setDone(done + 1), done === 0 ? 1000 : 800);
    return () => clearTimeout(timer);
  }, [done]);

  let edit = 0;
  return (
    <Box className={cn(CARD, className)}>
      <div className="flex items-center gap-3 px-2 pt-1">
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-sm font-medium text-foreground">Reply to Ayu Lestari</p>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">Re: Refund for order #2041</p>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-3.5">{SPARKLES.map((d) => <path key={d} d={d} />)}</svg>
          Plain words
        </span>
      </div>
      <div className={cn(PANEL, "flex flex-col gap-3 p-4 text-sm leading-relaxed text-foreground")}>
        <p>Hi Ayu,</p>
        <p>
          {REPLY.map((part, i) => {
            if (typeof part === "string") return part;
            const changed = !original && edit++ < done;
            return changed ? (
              <mark key={i} className="rounded-[3px] bg-primary/12 px-0.5 text-foreground">{part[1]}</mark>
            ) : (
              <span key={i} className={cn(!original && "text-muted-foreground")}>{part[0]}</span>
            );
          })}
        </p>
        <p>Dewi, Midone Café</p>
        <div className="mt-1 flex items-center justify-between gap-3 border-t border-dashed border-border pt-3">
          <span aria-live="polite" className="text-xs text-muted-foreground tabular-nums">{original ? "The first draft" : `${done} of ${EDITS} phrases plainer`}</span>
          <span className="flex gap-2">
            <Button size="sm" look="outline" variant="ghost" disabled={done < EDITS} onClick={() => setOriginal(!original)}>{original ? "Show edits" : "Show original"}</Button>
            <Button size="sm" look="outline" variant="ghost" disabled={done < EDITS} onClick={() => (setDone(0), setOriginal(false))}>Rewrite again</Button>
          </span>
        </div>
      </div>
    </Box>
  );
}

export default PlainReply;
