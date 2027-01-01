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
  // Kez (ops/scripts/kez-shots.mjs): four of its apps, in its three looks, a different mix per stack.
  "kez-react": ["kez-billing-light", "kez-energy-dark", "kez-resources-cosmic"],
  "kez-next": ["kez-energy-dark", "kez-resources-light", "kez-billing-light"],
  "kez-vue": ["kez-workforce-light", "kez-billing-dark", "kez-energy-light"],
  "kez-svelte": ["kez-resources-cosmic", "kez-workforce-light", "kez-billing-dark"],
  "kez-html": ["kez-energy-light", "kez-resources-light", "kez-workforce-cosmic"],
  "kez-laravel": ["kez-billing-dark", "kez-workforce-cosmic", "kez-resources-light"],
  // Rocketman (ops/scripts/rocketman-shots.mjs): its two themes, light and dark, a different mix per stack.
  "rocketman-vue": ["rocketman-lucent-light", "rocketman-waveform-dark", "rocketman-chat-light"],
  "rocketman-react": ["rocketman-waveform-light", "rocketman-lucent-dark", "rocketman-product-dark"],
  "rocketman-html": ["rocketman-waveform-dark", "rocketman-lucent-light", "rocketman-chat-light"],
  "rocketman-laravel": ["rocketman-product-dark", "rocketman-waveform-light", "rocketman-lucent-dark"],
  // Tailwise (ops/scripts/tailwise-shots.mjs): a side-menu and a top-menu theme each, light and dark, a different mix per stack.
  "tailwise-vue": ["tailwise-echo-light", "tailwise-razor-dark", "tailwise-chat-light"],
  "tailwise-react": ["tailwise-hurricane-light", "tailwise-havoc-dark", "tailwise-product-dark"],
  "tailwise-html": ["tailwise-havoc-dark", "tailwise-echo-light", "tailwise-chat-light"],
  "tailwise-laravel": ["tailwise-product-dark", "tailwise-hurricane-light", "tailwise-razor-dark"],
  // Octarine (ops/scripts/octarine-shots.mjs): its packs' desks and its own apps, light and dark.
  "octarine-react": ["octarine-markets-dark", "octarine-campus-light", "octarine-music-dark"],
  // Bryo (ops/scripts/bryo-shots.mjs): its dashboards, Ask AI on an invoice and Approvals, light and dark, a different mix per stack.
  "bryo-vue": ["bryo-analytics-light", "bryo-approvals-dark", "bryo-invoice-light"],
  "bryo-react": ["bryo-invoice-light", "bryo-crm-dark", "bryo-ecommerce-light"],
  "bryo-next": ["bryo-crm-dark", "bryo-analytics-light", "bryo-finance-dark"],
  "bryo-laravel": ["bryo-approvals-dark", "bryo-ecommerce-light", "bryo-analytics-light"],
};
export const rowShots = (id: string) => ROW[id] ?? ROW.vue;

/** A template page's four: its theme with each menu, light and dark; for Kez, an app in each look;
 *  for Rocketman, each theme light and dark; for Tailwise, two side-menu and two top-menu themes;
 *  for Octarine, its three packs' desks and Mail; for Bryo, Analytics, Ask AI on an invoice, CRM and Approvals. */
export const pageShots = (theme: string) =>
  theme === "kez"
    ? ["kez-billing-light", "kez-workforce-cosmic", "kez-energy-dark", "kez-resources-light"]
    : theme === "rocketman"
      ? ["rocketman-lucent-light", "rocketman-lucent-dark", "rocketman-waveform-light", "rocketman-waveform-dark"]
      : theme === "tailwise"
      ? ["tailwise-echo-light", "tailwise-razor-dark", "tailwise-hurricane-light", "tailwise-havoc-dark"]
      : theme === "octarine"
      ? ["octarine-markets-dark", "octarine-sentinel-dark", "octarine-campus-light", "octarine-mail-light"]
      : theme === "bryo"
      ? ["bryo-analytics-light", "bryo-invoice-light", "bryo-crm-dark", "bryo-approvals-dark"]
      : [`theme-${theme}-side-light`, `theme-${theme}-side-dark`, `theme-${theme}-top-light`, `theme-${theme}-top-dark`];
