import type { HTMLAttributes } from "react";
import { cn } from "./cn";

// @midone-classes skeleton (written by npm run sync from spec/skeleton.js: change them there)
const classes = {
  base: "animate-pulse bg-muted",
  shape: {
    box: "rounded-control",
    circle: "rounded-full",
  },
} as const;
// @end

/** <Skeleton className="h-4 w-48" /> · <Skeleton circle className="size-10" />: hidden from screen readers; say "Loading" once on the area (role="status" aria-busy="true" aria-label="Loading"). */
export function Skeleton({ circle, className, ...props }: HTMLAttributes<HTMLDivElement> & { circle?: boolean }) {
  return <div data-midone="skeleton" aria-hidden="true" className={cn(classes.base, classes.shape[circle ? "circle" : "box"], className)} {...props} />;
}
