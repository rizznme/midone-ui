// The templates' screenshots (site/assets/shots): each theme with a side and a top menu, light and
// dark, and single pages. The store's list shows three per template, a template's page four.
import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/shots/*.webp", { eager: true });

export function shot(name: string): ImageMetadata {
  const image = files[`../assets/shots/${name}.webp`]?.default;
  if (!image) throw new Error(`No screenshot "${name}" in site/assets/shots`);
  return image;
}

/** What each template's row in the store shows: its theme first, then two of its pages, different
 *  for each template so the list doesn't repeat itself (React and Svelte share a theme). */
const ROW: Record<string, [string, string, string]> = {
  vue: ["theme-rubick-side-light", "page-sales", "page-pos"],
  react: ["theme-enigma-side-light", "page-orders", "page-chat"],
  svelte: ["theme-enigma-top-dark", "page-calendar", "page-finance"],
  html: ["theme-icewall-side-light", "page-inbox", "page-products"],
  laravel: ["theme-tinker-side-light", "page-invoice", "page-users"],
};
export const rowShots = (id: string) => ROW[id] ?? ROW.vue;

/** A template page's four: its theme with each menu, light and dark. */
export const pageShots = (theme: string) => [`theme-${theme}-side-light`, `theme-${theme}-side-dark`, `theme-${theme}-top-light`, `theme-${theme}-top-dark`];
