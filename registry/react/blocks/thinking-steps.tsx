// Thinking steps: what the assistant thinks while it works, then what it did. Thinking counts
// the seconds while its thoughts are written out; once done it folds into "Thought for 12s"
// over the steps it took, each with a check. Both parts open and close.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The thoughts are demo data.
import { useEffect, useState } from "react";
import { Box } from "../box";
import { cn } from "../cn";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  chevron: ["m18 15-6-6-6 6"],
  done: ["M22 11.08V12a10 10 0 1 1-5.93-9.14", "m9 11 3 3L22 4"],
};
const Icon = ({ name, className }: { name: keyof typeof ICONS; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    {ICONS[name].map((d) => <path key={d} d={d} />)}
  </svg>
);

const CARD = "flex w-full min-w-0 max-w-md flex-col gap-3 p-4";
const THOUGHTS = [
  "The question is which drinks to cut from the winter menu. Sort the last four weeks of sales by drink, then look at the margin, so a cheap drink that sells a lot is not cut by mistake.",
  "Two drinks are new this month, so give them the weeks they have instead of four.",
];
const STEPS = [
  { title: "Searched 4 weekly sales reports", note: "28 drinks" },
  { title: "Read the cost sheet", note: "Google Sheets" },
  { title: "Compared margin with sales", note: "" },
];
const TEXT = THOUGHTS.join("\n");
const THINK = 12; // seconds it thinks for
const TOGGLE = "flex w-fit cursor-pointer items-center gap-2 rounded-item text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring";

export function ThinkingSteps({ className }: { className?: string }) {
  const [tenths, setTenths] = useState(0);
  const [openThoughts, setOpenThoughts] = useState(true);
  const [openSteps, setOpenSteps] = useState(true);

  // Thinking runs for THINK seconds, the thoughts written out over the first eight.
  useEffect(() => {
    if (tenths >= THINK * 10) return;
    const timer = setTimeout(() => setTenths(tenths + 1), 100);
    return () => clearTimeout(timer);
  }, [tenths]);

  const done = tenths >= THINK * 10;
  const written = TEXT.slice(0, Math.round((Math.min(tenths, 80) / 80) * TEXT.length)).split("\n");
  return (
    <Box className={cn(CARD, className)}>
      <button type="button" aria-expanded={openThoughts} onClick={() => setOpenThoughts(!openThoughts)} className={cn(TOGGLE, "text-muted-foreground hover:text-foreground")}>
        {done ? <Icon name="done" className="size-4 text-success" /> : <span className="size-4 animate-spin rounded-full border-2 border-primary/20 border-t-primary motion-reduce:animate-none" />}
        <span className={cn(!done && "text-foreground")}>{done ? `Thought for ${THINK}s` : "Thinking…"}</span>
        {!done && <span className="text-xs tabular-nums">{Math.floor(tenths / 10)}s</span>}
        <Icon name="chevron" className={cn("size-3.5 transition-transform", !openThoughts && "rotate-180")} />
      </button>
      {openThoughts && (
        <div className="ms-2 flex flex-col gap-2 border-s border-border ps-4 text-sm leading-relaxed text-muted-foreground">
          {written.map((t, i) => <p key={i}>{t}</p>)}
        </div>
      )}
      {done && (
        <>
          <button type="button" aria-expanded={openSteps} onClick={() => setOpenSteps(!openSteps)} className={cn(TOGGLE, "font-medium text-foreground")}>
            Steps
            <Icon name="chevron" className={cn("size-3.5 text-muted-foreground transition-transform", !openSteps && "rotate-180")} />
          </button>
          {openSteps && (
            <ul className="ms-2 flex flex-col gap-2 border-s border-border ps-4">
              {STEPS.map((s) => (
                <li key={s.title} className="flex items-center gap-2 text-sm text-foreground">
                  <Icon name="done" className="size-4 shrink-0 text-success" />
                  {s.title}
                  {s.note && <span className="text-xs text-muted-foreground">{s.note}</span>}
                </li>
              ))}
            </ul>
          )}
          <button type="button" onClick={() => setTenths(0)} className="w-fit cursor-pointer rounded-item text-xs text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring">Think again</button>
        </>
      )}
    </Box>
  );
}

export default ThinkingSteps;
