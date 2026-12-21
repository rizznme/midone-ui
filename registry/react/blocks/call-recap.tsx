// Call recap: the assistant writes up a call with a supplier. It reads the transcript first,
// then the summary, the decisions and the action items arrive one by one; a finished recap
// can go to the team. Read again starts it over.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The call is demo data.
import { useEffect, useState } from "react";
import { Box } from "../box";
import { Button } from "../button";
import { cn } from "../cn";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  phone: ["M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"],
  check: ["M20 6 9 17l-5-5"],
  sparkles: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
};
const Icon = ({ name, className }: { name: keyof typeof ICONS; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    {ICONS[name].map((d) => <path key={d} d={d} />)}
  </svg>
);

const CARD = "flex w-full min-w-0 max-w-md flex-col gap-2 bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))] from-transparent to-transparent p-2";
const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const SUMMARY = "Kopi Pagi will raise the price of house beans by 6% from January. They offered to hold this month's price if we order 40 kg before Friday.";
const DECISIONS = ["Order 40 kg of house beans this week, at today's price", "Try their new Flores single origin at the Braga counter"];
const ACTIONS = [
  { task: "Place the 40 kg order", who: "RP", name: "Rina Putri", due: "Thu" },
  { task: "Update the January menu prices", who: "BS", name: "Bayu Saputra", due: "Dec 28" },
  { task: "Book a tasting for the Flores beans", who: "DA", name: "Dewi Anggraini", due: "Fri" },
];
// What is shown, by step: reading, then the summary, each decision and each action item.
const STEPS = 1 + 1 + DECISIONS.length + ACTIONS.length;

export function CallRecap({ className }: { className?: string }) {
  const [step, setStep] = useState(0);
  const [sent, setSent] = useState(false);

  // A new part arrives every 0.9 seconds after 2 seconds of reading.
  useEffect(() => {
    if (step >= STEPS) return;
    const timer = setTimeout(() => setStep(step + 1), step === 0 ? 2000 : 900);
    return () => clearTimeout(timer);
  }, [step]);

  const decisions = Math.max(0, Math.min(DECISIONS.length, step - 2));
  const actions = Math.max(0, Math.min(ACTIONS.length, step - 2 - DECISIONS.length));
  const done = step >= STEPS;
  const title = "text-xs font-medium text-muted-foreground";

  return (
    <Box className={cn(CARD, className)}>
      <div className="flex items-center gap-3 px-2 pt-1">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-control border border-border bg-card text-foreground"><Icon name="phone" className="size-4" /></span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="truncate text-sm font-medium text-foreground">Supplier call recap</p>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">Kopi Pagi Roasters · Phone call · 18 min</p>
        </div>
        <span className="shrink-0 text-xs text-muted-foreground">Dec 12</span>
      </div>
      <div className={cn(PANEL, "flex min-h-80 flex-col gap-4 p-4")}>
        {step === 0 ? (
          <>
            <p className="flex items-center gap-2 text-xs text-muted-foreground"><Icon name="sparkles" className="size-3.5 text-primary" />Reading the call transcript…</p>
            {[80, 64, 72, 48, 76, 56].map((w, i) => (
              <span key={i} className="h-2 animate-pulse rounded-full bg-muted motion-reduce:animate-none" style={{ width: `${w}%` }} />
            ))}
          </>
        ) : (
          <>
            <section>
              <p className={title}>Summary</p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground">{SUMMARY}</p>
            </section>
            {decisions > 0 && (
              <section>
                <p className={title}>Decisions</p>
                <ul className="mt-1.5 flex flex-col gap-1.5">
                  {DECISIONS.slice(0, decisions).map((d) => (
                    <li key={d} className="flex gap-2 text-sm text-foreground"><Icon name="check" className="mt-0.5 size-4 shrink-0 text-success" />{d}</li>
                  ))}
                </ul>
              </section>
            )}
            {actions > 0 && (
              <section>
                <p className={title}>Action items</p>
                <ul className="mt-1.5 flex flex-col">
                  {ACTIONS.slice(0, actions).map((a) => (
                    <li key={a.task} className="flex items-center gap-2.5 py-1.5 text-sm">
                      <span className="size-4 shrink-0 rounded-full border border-input" />
                      <span className="min-w-0 flex-1 truncate text-foreground">{a.task}</span>
                      <span title={a.name} className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-[0.625rem] font-medium text-foreground">{a.who}</span>
                      <span className="w-12 shrink-0 text-end text-xs text-muted-foreground">{a.due}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-dashed border-border pt-3">
          <span aria-live="polite" className="text-xs text-muted-foreground">{done ? (sent ? "Sent to the team" : "Recap ready") : "Writing…"}</span>
          <span className="flex gap-2">
            <Button size="sm" look="outline" variant="ghost" onClick={() => (setStep(0), setSent(false))}>Read again</Button>
            <Button size="sm" disabled={!done || sent} onClick={() => setSent(true)}>Send to team</Button>
          </span>
        </div>
      </div>
    </Box>
  );
}

export default CallRecap;
