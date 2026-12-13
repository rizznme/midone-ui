// Assistant message: one reply from the café's assistant. How long it thought sits on top; the
// words fade in one by one, then copy, thumbs and retry appear under them. Retry writes it again.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The reply is demo data.
import { useEffect, useState } from "react";
import { Box } from "../box";
import { cn } from "../cn";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  sparkles: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
  copy: ["M8 8h12v12H8z", "M4 16V4h12"],
  up: ["M7 10v12", "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"],
  down: ["M17 14V2", "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"],
  retry: ["M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", "M3 3v5h5"],
  check: ["M20 6 9 17l-5-5"],
};
const Icon = ({ name, className }: { name: keyof typeof ICONS; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    {ICONS[name].map((d) => <path key={d} d={d} />)}
  </svg>
);

const CARD = "flex w-full min-w-0 max-w-md flex-col gap-3 p-4";
const REPLY = "Two things stood out this week. Oat milk ran out on Thursday and Friday, and the new Flores beans sold 30% faster than the house blend. I'd order 6 more litres of oat milk before the weekend.";
const WORDS = REPLY.split(" ");
const ACTION = "flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring aria-pressed:text-primary";

export function AssistantMessage({ className }: { className?: string }) {
  const [shown, setShown] = useState(0); // words in
  const [vote, setVote] = useState<"up" | "down" | null>(null);
  const [copied, setCopied] = useState(false);

  // A word every 70 ms, after the thinking line.
  useEffect(() => {
    if (shown >= WORDS.length) return;
    const timer = setTimeout(() => setShown(shown + 1), shown === 0 ? 600 : 70);
    return () => clearTimeout(timer);
  }, [shown]);

  const done = shown >= WORDS.length;
  return (
    <Box className={cn(CARD, className)}>
      <div className="flex items-center gap-2">
        <span className="flex size-6 items-center justify-center rounded-item bg-primary text-primary-foreground"><Icon name="sparkles" className="size-3.5" /></span>
        <span className="text-sm font-medium text-foreground">Café assistant</span>
        <span className="text-xs text-muted-foreground">2:14 PM</span>
      </div>
      <p className="text-xs text-muted-foreground">Thought for 12s</p>
      <p className="text-sm leading-relaxed text-foreground">
        {WORDS.map((w, i) => (
          <span key={i} className={cn("transition-[opacity,filter] duration-300 motion-reduce:transition-none", i < shown ? "opacity-100 blur-none" : "opacity-0 blur-sm")}>{i ? ` ${w}` : w}</span>
        ))}
      </p>
      <div className={cn("-ms-1.5 flex items-center gap-0.5 transition-opacity", !done && "invisible opacity-0")}>
        <button type="button" aria-label={copied ? "Copied" : "Copy"} onClick={() => (navigator.clipboard?.writeText(REPLY).catch(() => {}), setCopied(true))} className={ACTION}><Icon name={copied ? "check" : "copy"} className="size-3.5" /></button>
        <button type="button" aria-label="Good answer" aria-pressed={vote === "up"} onClick={() => setVote(vote === "up" ? null : "up")} className={ACTION}><Icon name="up" className="size-3.5" /></button>
        <button type="button" aria-label="Bad answer" aria-pressed={vote === "down"} onClick={() => setVote(vote === "down" ? null : "down")} className={ACTION}><Icon name="down" className="size-3.5" /></button>
        <button type="button" aria-label="Write it again" onClick={() => (setShown(0), setVote(null), setCopied(false))} className={ACTION}><Icon name="retry" className="size-3.5" /></button>
      </div>
    </Box>
  );
}

export default AssistantMessage;
