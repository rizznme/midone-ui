import { cn } from "./cn";

// @midone-classes progress (written by npm run sync from spec/progress.js: change them there)
const classes = {
  root: "flex w-full flex-col gap-2",
  head: "flex items-center justify-between text-xs",
  label: "font-medium",
  value: "text-muted-foreground tabular-nums",
  track: "h-1.5 w-full overflow-hidden rounded-full bg-foreground/10",
  range: "h-full rounded-full bg-primary/70 transition-all duration-500 ease-out",
  circle: {
    root: "relative inline-flex shrink-0 items-center justify-center",
    size: {
      sm: "size-10 [&>span]:text-[0.625rem]",
      md: "size-14",
      lg: "size-20",
    },
    svg: "absolute inset-0 size-full -rotate-90",
    track: "stroke-foreground/10",
    range: "stroke-primary/70 transition-all duration-500 ease-out [stroke-linecap:round]",
    value: "text-xs font-medium tabular-nums",
  },
} as const;
// @end

type Common = { value: number; max?: number; label?: string; "aria-label"?: string; showValue?: boolean; className?: string };
const percent = (value: number, max: number) => Math.round(Math.min(100, Math.max(0, (value / max) * 100)));

/** <Progress value={64} label="Upload" /> */
export function Progress({ value, max = 100, label, showValue = true, className, "aria-label": ariaLabel }: Common) {
  const p = percent(value, max);
  return (
    <div data-midone="progress" role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={ariaLabel ?? label} className={cn(classes.root, className)}>
      {(label || showValue) && (
        <div className={classes.head}>
          <span className={classes.label}>{label}</span>
          {showValue && <span className={classes.value}>{p}%</span>}
        </div>
      )}
      <div className={classes.track}><div className={classes.range} style={{ width: `${p}%` }} /></div>
    </div>
  );
}

/** <ProgressCircle value={64} size="lg" /> */
export function ProgressCircle({ value, max = 100, label, showValue = true, size = "md", className, "aria-label": ariaLabel }: Common & { size?: keyof typeof classes.circle.size }) {
  const p = percent(value, max);
  return (
    <div data-midone="progress-circle" role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={ariaLabel ?? label} className={cn(classes.circle.root, classes.circle.size[size], className)}>
      <svg viewBox="0 0 36 36" className={classes.circle.svg}>
        <circle cx="18" cy="18" r="15.915" fill="none" strokeWidth="3" className={classes.circle.track} />
        <circle cx="18" cy="18" r="15.915" fill="none" strokeWidth="3" strokeDasharray="100" strokeDashoffset={100 - p} className={classes.circle.range} />
      </svg>
      {showValue && <span className={classes.circle.value}>{p}%</span>}
    </div>
  );
}
