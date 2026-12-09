import { twMerge } from "tailwind-merge";

/** Joins class names, the later ones winning where they clash: cn("h-9", "h-12") is "h-12". */
export function cn(...classes: Array<string | false | null | undefined>) {
  return twMerge(classes.filter(Boolean).join(" "));
}
