// The mockups as pictures: ops/scripts/mockup-shots.mjs photographs each stage and template cover
// (site/pages/shot) into site/assets/mockup-shots/<slug>.webp, and the galleries, the store's
// cards and the template pages show those. Dozens of live CSS-3D mockups on one page run a
// phone's graphics memory out (Chrome on Android drops whole layers: grounds go black, phones
// go grey), so only a mockup's own page in the slide-over draws them live.
import type { ImageMetadata } from "astro";
import { STAGES } from "./demos";
import { TEMPLATES } from "../lib/store";

// Every template's cover is a mockup (mockups/covers.tsx); the devices alone are the home page's
// carousel's, which shows the Midone templates.
const MIDONE = TEMPLATES.filter((t) => t.family === "midone");
export const SHOT_SLUGS = [...TEMPLATES.map((t) => `cover-${t.id}`), ...MIDONE.map((t) => `device-${t.id}`), ...Object.entries(STAGES).flatMap(([name, stages]) => stages.map((_, i) => `${name}-${i}`))];

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/mockup-shots/*.webp", { eager: true });

/** A stage's picture ("laptop-0"), a template's cover ("cover-vue") or its device alone ("device-vue"). */
export function shotOf(slug: string): ImageMetadata {
  const image = files[`../assets/mockup-shots/${slug}.webp`]?.default;
  if (!image) throw new Error(`No picture for "${slug}": run node ops/scripts/mockup-shots.mjs ${slug} (with npm run site going)`);
  return image;
}
