// Voice assistant: a call with the café's assistant. The orb breathes in the theme's primary
// colour while it listens, thinks and speaks; the call timer runs; Mute and Captions switch on
// and off, and End closes the call (Call again starts a new one).
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The talk is demo data.
import { useEffect, useRef, useState } from "react";
import { Box } from "../box";
import { Button } from "../button";
import { cn } from "../cn";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  sparkles: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
  mic: ["M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z", "M19 10v2a7 7 0 0 1-14 0v-2", "M12 19v3"],
  micOff: ["m2 2 20 20", "M18.89 13.23A7.12 7.12 0 0 0 19 12v-2", "M5 10v2a7 7 0 0 0 12 5", "M15 9.34V5a3 3 0 0 0-5.68-1.33", "M9 9v3a3 3 0 0 0 5.12 2.12", "M12 19v3"],
  captions: ["M7 15h4M15 15h2M7 11h2M13 11h4", "M3 5h18v14H3z"],
  phoneOff: ["M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2C10.611 22 2 13.389 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473", "M22 2 2 22"],
};
const Icon = ({ name, className }: { name: keyof typeof ICONS; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    {ICONS[name].map((d) => <path key={d} d={d} />)}
  </svg>
);

const CARD = "flex w-full min-w-0 max-w-xs flex-col items-center gap-2 bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))] from-transparent to-transparent p-4";
// The orb: the primary colour, lit from the top left, glowing into the card.
const ORB = {
  background: "radial-gradient(circle at 35% 30%, color-mix(in oklab, var(--color-primary) 35%, var(--color-card)), var(--color-primary) 55%, color-mix(in oklab, var(--color-primary) 65%, var(--color-foreground)))",
  boxShadow: "0 0 48px color-mix(in oklab, var(--color-primary) 40%, transparent)",
};
// What the assistant is doing, in turn, and what the captions say meanwhile.
const STEPS = [
  { state: "Listening", caption: "“How many croissants did we sell today?”" },
  { state: "Thinking", caption: "Checking today's sales…" },
  { state: "Speaking", caption: "“Ninety-two, eight more than last Friday.”" },
] as const;
const TOGGLE = "flex size-11 cursor-pointer items-center justify-center rounded-full border transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring";
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export function VoiceAssistant({ className }: { className?: string }) {
  const [seconds, setSeconds] = useState(84);
  const [step, setStep] = useState(0);
  const [muted, setMuted] = useState(false);
  const [captions, setCaptions] = useState(true);
  const [ended, setEnded] = useState(false);
  const orb = useRef<HTMLDivElement>(null);

  // The call's clock, and the assistant's turn, every 3 seconds.
  useEffect(() => {
    if (ended) return;
    const timer = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    const turns = setInterval(() => setStep((s) => (s + 1) % STEPS.length), 3000);
    return () => (clearInterval(timer), clearInterval(turns));
  }, [ended]);

  // The orb breathes: slowly while listening, quicker while speaking, still once the call ends.
  useEffect(() => {
    if (!orb.current || ended || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fast = STEPS[step].state === "Speaking";
    const run = orb.current.animate([{ transform: "scale(0.94)" }, { transform: "scale(1.04)" }], { duration: fast ? 420 : 1400, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
    return () => run.cancel();
  }, [step, ended]);

  const restart = () => (setSeconds(0), setStep(0), setEnded(false));

  return (
    <Box className={cn(CARD, className)}>
      <div className="flex w-full items-center gap-2 text-xs">
        <Icon name="sparkles" className="size-3.5 text-primary" />
        <span className="font-medium text-foreground">Café assistant</span>
        <span className="ms-auto flex items-center gap-1.5 rounded-full border border-border bg-card px-2 py-0.5 text-muted-foreground tabular-nums">
          <span className={cn("size-1.5 rounded-full", ended ? "bg-muted-foreground" : "bg-success")} />
          {clock(seconds)}
        </span>
      </div>
      <div className="flex h-44 items-center justify-center">
        <div ref={orb} className={cn("size-32 rounded-full transition-opacity", ended && "opacity-30 grayscale")} style={ORB} />
      </div>
      <p aria-live="polite" className="text-sm font-medium text-foreground">{ended ? `Call ended · ${clock(seconds)}` : muted ? "Muted" : STEPS[step].state}</p>
      <p className={cn("min-h-10 px-2 text-center text-xs text-muted-foreground", !(captions && !ended) && "invisible")}>{STEPS[step].caption}</p>
      {ended ? (
        <Button size="sm" className="mt-2 mb-1" onClick={restart}>Call again</Button>
      ) : (
        <div className="mt-2 flex items-start gap-5">
          {[
            { label: muted ? "Unmute" : "Mute", icon: muted ? "micOff" : "mic", on: muted, act: () => setMuted(!muted) },
            { label: "Captions", icon: "captions", on: captions, act: () => setCaptions(!captions) },
          ].map((c) => (
            <span key={c.label} className="flex flex-col items-center gap-1.5 text-[0.6875rem] text-muted-foreground">
              <button type="button" aria-pressed={c.on} aria-label={c.label} onClick={c.act} className={cn(TOGGLE, c.on ? "border-primary/30 bg-primary/10 text-primary" : "border-border bg-card text-foreground hover:bg-accent")}>
                <Icon name={c.icon as keyof typeof ICONS} className="size-4" />
              </button>
              {c.label}
            </span>
          ))}
          <span className="flex flex-col items-center gap-1.5 text-[0.6875rem] text-muted-foreground">
            <button type="button" aria-label="End call" onClick={() => setEnded(true)} className={cn(TOGGLE, "border-danger bg-danger text-danger-foreground hover:opacity-90")}>
              <Icon name="phoneOff" className="size-4" />
            </button>
            End
          </span>
        </div>
      )}
    </Box>
  );
}

export default VoiceAssistant;
