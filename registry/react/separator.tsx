import { cn } from "./cn";

// @midone-classes separator (written by npm run sync from spec/separator.js: change them there)
const classes = {
  base: "shrink-0 bg-foreground/15 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
} as const;
// @end

/** <Separator /> · <Separator orientation="vertical" /> */
export function Separator({ orientation = "horizontal", className }: { orientation?: "horizontal" | "vertical"; className?: string }) {
  return <div data-midone="separator" role="separator" aria-orientation={orientation} data-orientation={orientation} className={cn(classes.base, className)} />;
}
