// The template screenshots (site/assets/shots, written by ops/scripts/shots.mjs from the live
// demo), by name: shot("theme-rubick-side-light"), shot("page-pos").
import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/shots/*.webp", { eager: true });
const byName = Object.fromEntries(Object.entries(files).map(([path, mod]) => [path.split("/").pop()!.replace(".webp", ""), mod.default]));

export function shot(name: string): ImageMetadata {
  const image = byName[name];
  if (!image) throw new Error(`No screenshot "${name}" in site/assets/shots: run node ops/scripts/shots.mjs`);
  return image;
}
