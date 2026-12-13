// Answer feedback: the actions under a reply, and what happens on a thumbs down. It opens a small
// form: a few reasons to pick, a note, and Send. Sending thanks you and closes it; a thumbs up
// just thanks you.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The reply is demo data.
import { useState } from "react";
import { Box } from "../box";
import { Button } from "../button";
import { cn } from "../cn";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  copy: ["M8 8h12v12H8z", "M4 16V4h12"],
  retry: ["M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", "M3 3v5h5"],
  up: ["M7 10v12", "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"],
  down: ["M17 14V2", "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"],
  close: ["M18 6 6 18", "m6 6 12 12"],
  check: ["M20 6 9 17l-5-5"],
};
const Icon = ({ name, className }: { name: keyof typeof ICONS; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    {ICONS[name].map((d) => <path key={d} d={d} />)}
  </svg>
);

const CARD = "flex w-full min-w-0 max-w-md flex-col gap-3 p-4";
const REASONS = ["Wrong numbers", "Out of date", "Too long", "Missed the point"];
const ACTION = "flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring aria-pressed:text-primary";

export function AnswerFeedback({ className }: { className?: string }) {
  const [vote, setVote] = useState<"up" | "down" | null>("down");
  const [open, setOpen] = useState(true);
  const [reasons, setReasons] = useState<string[]>(["Out of date"]);
  const [note, setNote] = useState("");
  const [thanked, setThanked] = useState(false);

  const down = () => (vote === "down" ? (setVote(null), setOpen(false)) : (setVote("down"), setOpen(true), setThanked(false)));
  const up = () => (setVote(vote === "up" ? null : "up"), setOpen(false), setThanked(vote !== "up"));
  const pick = (r: string) => setReasons(reasons.includes(r) ? reasons.filter((x) => x !== r) : [...reasons, r]);
  return (
    <Box className={cn(CARD, className)}>
      <p className="text-sm leading-relaxed text-foreground">Two supplier bills are overdue, Kopi Pagi and Susu Segar. I drafted a reminder for each.</p>
      <div className="-ms-1.5 flex items-center gap-0.5">
        <button type="button" aria-label="Copy" className={ACTION}><Icon name="copy" className="size-3.5" /></button>
        <button type="button" aria-label="Write it again" className={ACTION}><Icon name="retry" className="size-3.5" /></button>
        <button type="button" aria-label="Good answer" aria-pressed={vote === "up"} onClick={up} className={ACTION}><Icon name="up" className="size-3.5" /></button>
        <button type="button" aria-label="Bad answer" aria-pressed={vote === "down"} aria-expanded={open} onClick={down} className={ACTION}><Icon name="down" className="size-3.5" /></button>
        {thanked && <span className="ms-2 flex items-center gap-1 text-xs text-muted-foreground"><Icon name="check" className="size-3.5 text-success" />Thanks, noted</span>}
      </div>
      {open && (
        <div className="flex flex-col gap-3 rounded-control border border-border bg-card p-3.5 shadow-control">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-foreground">What was off?</p>
            <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="-me-1 flex size-6 cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring"><Icon name="close" className="size-3.5" /></button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {REASONS.map((r) => (
              <button key={r} type="button" aria-pressed={reasons.includes(r)} onClick={() => pick(r)} className="h-7 cursor-pointer rounded-full border border-border px-2.5 text-xs text-foreground outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring aria-pressed:border-primary/30 aria-pressed:bg-primary/10 aria-pressed:text-primary">{r}</button>
            ))}
          </div>
          <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} aria-label="Details" placeholder="Anything else? (optional)" className="block w-full resize-none rounded-control border border-input bg-transparent px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-ring" />
          <div className="flex justify-end gap-2">
            <Button size="sm" look="outline" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button size="sm" disabled={!reasons.length && !note.trim()} onClick={() => (setOpen(false), setThanked(true), setReasons([]), setNote(""))}>Send</Button>
          </div>
        </div>
      )}
    </Box>
  );
}

export default AnswerFeedback;
