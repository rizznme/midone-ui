import * as zag from "@zag-js/steps";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes steps (written by npm run sync from spec/steps.js: change them there)
const classes = {
  root: "w-full",
  list: "flex items-center gap-3",
  item: "group/step flex flex-1 items-center gap-3 last:flex-none",
  trigger: "flex shrink-0 cursor-pointer items-center gap-2.5 rounded-item text-start outline-none focus-visible:ring-3 focus-visible:ring-ring disabled:cursor-default",
  indicator: "grid size-6 shrink-0 place-items-center rounded-full border border-input bg-card text-xs font-medium tabular-nums text-muted-foreground transition-[background-color,border-color,color] duration-200 ease-out data-current:border-primary data-current:text-primary data-complete:border-primary data-complete:bg-primary data-complete:text-primary-foreground [&_svg]:size-3",
  title: "text-sm font-medium text-muted-foreground transition-colors duration-200 group-data-current/step:text-foreground group-data-complete/step:text-foreground",
  description: "block text-xs font-normal text-muted-foreground",
  separator: "h-px min-w-4 flex-1 bg-border transition-colors duration-300 data-complete:bg-primary",
} as const;
// @end

export type Step = { title: string; description?: string };
export type StepsProps = {
  steps: Step[];
  /** The step they are on, from 0. */
  step?: number;
  defaultStep?: number;
  /** Clicking a step goes to it: only back (the default, `linear`), or anywhere. */
  linear?: boolean;
  onStepChange?: (step: number) => void;
  className?: string;
};

/** <Steps steps={[{ title: "Your business" }, { title: "Payments" }, { title: "Go live" }]} step={step} onStepChange={setStep} /> */
export function Steps({ steps, step, defaultStep, linear = true, onStepChange, className }: StepsProps) {
  const service = useMachine(zag.machine, {
    id: useId(), dir: useDir(),
    count: steps.length,
    step,
    defaultStep,
    linear,
    onStepChange: (d) => onStepChange?.(d.step),
  });
  const api = zag.connect(service, normalizeProps);
  // A progress list, not tabs: each step's content is the page's own, so zag's tablist roles would
  // point (aria-controls) at panels that don't exist. Steps are buttons in a list; the current one
  // carries aria-current="step".
  const { role: _r, "aria-owns": _o, "aria-orientation": _a, ...listProps } = api.getListProps() as Record<string, unknown>;
  const triggerProps = (index: number) => {
    const { role: _t, "aria-controls": _c, "aria-selected": _s, ...p } = api.getTriggerProps({ index }) as Record<string, unknown>;
    return p;
  };
  return (
    <div {...api.getRootProps()} data-midone="steps" className={cn(classes.root, className)}>
      <ol {...listProps} className={classes.list}>
        {steps.map((s, index) => {
          const state = api.getItemState({ index });
          return (
            <li key={index} {...api.getItemProps({ index })} className={classes.item}>
              <button {...triggerProps(index)} disabled={linear && !state.completed} className={classes.trigger}>
                <span {...api.getIndicatorProps({ index })} className={classes.indicator}>
                  {state.completed ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                  ) : (
                    index + 1
                  )}
                </span>
                <span className={classes.title}>
                  {s.title}
                  {s.description && <span className={classes.description}>{s.description}</span>}
                </span>
              </button>
              {index < steps.length - 1 && <span {...api.getSeparatorProps({ index })} className={classes.separator} />}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
