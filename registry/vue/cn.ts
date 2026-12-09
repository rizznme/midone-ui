import { extendTailwindMerge } from "tailwind-merge";

// Midone's own corners and shadows (from midone.css), so a class you pass wins over
// the built-in one: cn("rounded-box", "rounded-none") is "rounded-none".
const twMerge = extendTailwindMerge({ extend: { theme: { radius: ["item", "control", "box"], shadow: ["control", "box", "popup", "raised", "pressed"] } } });

/** Joins class names, the later ones winning where they clash: cn("h-9", "h-12") is "h-12". */
export function cn(...classes: Array<string | false | null | undefined>) {
  return twMerge(classes.filter(Boolean).join(" "));
}
