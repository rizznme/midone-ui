import { cn } from "./cn";
import { ILLUSTRATIONS, type IllustrationName } from "./illustration-core";

// @midone-classes illustration (written by npm run sync from spec/illustration.js: change them there)
const classes = {
  root: "relative inline-flex aspect-square shrink-0 items-center justify-center overflow-hidden rounded-control ring-1 ring-border ring-offset-2 ring-offset-card",
  size: {
    sm: "size-10",
    md: "size-16",
    lg: "size-24",
    xl: "size-40",
  },
  svg: "size-full [&_*]:[vector-effect:non-scaling-stroke]",
  tint: {
    burger: "bg-art-bun/18",
    latte: "bg-art-coffee/12",
    fries: "bg-art-red/12",
    pasta: "bg-art-yellow/22",
    donut: "bg-art-pink/22",
    milkshake: "bg-art-pink/18",
    sandwich: "bg-art-green/14",
    curry: "bg-art-orange/16",
    wings: "bg-art-orange/14",
    hotdog: "bg-art-red/12",
    cupcake: "bg-art-pink/18",
    lemonade: "bg-art-yellow/24",
    coldbrew: "bg-art-blue/22",
    noodles: "bg-art-green/16",
    salad: "bg-art-green/18",
    tea: "bg-art-bun/16",
  },
} as const;
// @end

type IllustrationProps = {
  /** Which dish or drink: burger, latte, fries, pasta, donut, milkshake, sandwich, curry, wings, hotdog, cupcake, lemonade, coldbrew, noodles, salad, tea. */
  name: IllustrationName;
  size?: keyof typeof classes.size;
  /** What it shows, for screen readers; its name by default. */
  label?: string;
  className?: string;
};

/** <Illustration name="burger" size="lg" /> */
export function Illustration({ name, size = "md", label, className }: IllustrationProps) {
  return (
    <div data-midone="illustration" role="img" aria-label={label ?? name} className={cn(classes.root, classes.size[size], classes.tint[name], className)}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        strokeWidth="1"
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
        className={classes.svg}
        dangerouslySetInnerHTML={{ __html: ILLUSTRATIONS[name] }}
      />
    </div>
  );
}
