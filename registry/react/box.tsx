import type { HTMLAttributes } from "react";
import { cn } from "./cn";

// @midone-classes box (written by npm run sync from spec/box.js: change them there)
const classes = {
  base: "relative rounded-box border border-border bg-card bg-linear-to-b from-transparent to-accent shadow-box p-5 outline-none",
  raised: {
    none: "",
    single: "mb-2.5 box-stack",
    double: "mb-[18px] box-stack-2",
  },
} as const;
// @end

/** <Box>...</Box> · <Box raised="double">...</Box> */
export function Box({ raised = "none", className, ...props }: HTMLAttributes<HTMLDivElement> & { raised?: keyof typeof classes.raised }) {
  return <div data-midone="box" className={cn(classes.base, classes.raised[raised], className)} {...props} />;
}
