// Compare answers: one prompt, three models answering side by side as they write. Each shows
// how long it took and how many words it used; the first to finish is marked fastest. Run
// again asks them all once more.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The answers are demo data.
import { useEffect, useState } from "react";
import { Badge } from "../badge";
import { Box } from "../box";
import { Button } from "../button";
import { cn } from "../cn";

const CARD = "flex w-full min-w-0 max-w-2xl flex-col gap-2 bg-[color-mix(in_oklab,var(--color-card)_55%,var(--color-background))] from-transparent to-transparent p-2";
const PANEL = "rounded-[calc(var(--radius-box)-0.25rem)] border border-border bg-card";
const PROMPT = "Write a short note to our regulars about Saturday's late opening.";
// Each model's answer, and how many characters it writes in a tenth of a second.
const MODELS = [
  { name: "Swift", meta: "1 credit", speed: 9, answer: "Heads up: this Saturday we open at 10:00 instead of 8:00 while the espresso machine gets serviced. See you then!" },
  { name: "Auto", meta: "3 credits", speed: 6, answer: "This Saturday we'll open a little later, at 10:00, while our espresso machine has its yearly service. Your usual order will be ready and waiting." },
  { name: "Deep", meta: "8 credits", speed: 4, answer: "A small change this weekend: on Saturday we open at 10:00 rather than 8:00, so our espresso machine can be serviced. Thank you for your patience, and see you for your morning coffee." },
];
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

export function CompareAnswers({ className }: { className?: string }) {
  const [tick, setTick] = useState(0); // tenths of a second since the run started

  // Ten ticks a second until every model has written its whole answer.
  const finished = MODELS.every((m) => tick * m.speed >= m.answer.length);
  useEffect(() => {
    if (finished) return;
    const timer = setTimeout(() => setTick(tick + 1), 100);
    return () => clearTimeout(timer);
  }, [tick, finished]);

  const doneAt = MODELS.map((m) => Math.ceil(m.answer.length / m.speed));
  const fastest = Math.min(...doneAt);

  return (
    <Box className={cn(CARD, className)}>
      <div className="flex items-center gap-3 px-2 pt-1">
        <div className="min-w-0 flex-1 leading-tight">
          <p className="text-sm font-medium text-foreground">Compare answers</p>
          <p className="mt-0.5 text-xs text-muted-foreground">3 models, one prompt</p>
        </div>
        <Button size="sm" look="outline" variant="ghost" disabled={!finished} onClick={() => setTick(0)}>Run again</Button>
      </div>
      <div className={cn(PANEL, "flex flex-col gap-3 p-3")}>
        <div className="rounded-control bg-muted/60 px-3 py-2.5">
          <p className="text-xs text-muted-foreground">Prompt</p>
          <p className="mt-1 text-sm text-foreground">{PROMPT}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {MODELS.map((m, i) => {
            const shown = m.answer.slice(0, tick * m.speed);
            const done = tick >= doneAt[i];
            return (
              <section key={m.name} className="flex min-h-56 flex-col rounded-control border border-border p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-foreground">{m.name}</span>
                  {done && doneAt[i] === fastest ? <Badge variant="success" look="outline">Fastest</Badge> : <span className="text-xs text-muted-foreground">{m.meta}</span>}
                </div>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-foreground">
                  {shown}
                  {!done && <span aria-hidden="true" className="ms-0.5 inline-block h-3 w-1.5 animate-pulse rounded-[1px] bg-primary align-middle motion-reduce:animate-none" />}
                </p>
                <p className="mt-3 border-t border-dashed border-border pt-2 text-xs text-muted-foreground tabular-nums">
                  {done ? `${(doneAt[i] / 10).toFixed(1)} s · ${words(m.answer)} words` : "Writing…"}
                </p>
              </section>
            );
          })}
        </div>
      </div>
    </Box>
  );
}

export default CompareAnswers;
