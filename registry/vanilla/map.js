// Map for plain HTML, Laravel Blade and Django. Copy the markup from map.html, put the
// markers in data-markers, then start it:
//
//   import { initMap } from "./map.js";
//   document.querySelectorAll('[data-midone="map"]').forEach((el) => initMap(el));
//
// On the root: data-markers (JSON: [{ lng, lat, title, description }]), data-routes (JSON:
// [{ from: [lng, lat], to: [lng, lat], muted, opacity }]), data-center
// ("[106.84, -6.21]"), data-zoom.
import { createMap } from "./map-core.js";

// @midone-classes map (written by npm run sync from spec/map.js: change them there)
const classes = {
  root: "relative isolate h-80 w-full overflow-hidden rounded-box border border-border bg-muted",
  canvas: "size-full",
  controls: "absolute end-3 top-3 z-10 flex flex-col divide-y divide-border overflow-hidden rounded-control border border-border bg-popover shadow-popup",
  control: "flex size-8 cursor-pointer items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset [&>svg]:size-4",
  marker: "group flex size-4 cursor-pointer items-center justify-center rounded-full outline-none",
  dot: "size-4 rounded-full border border-primary/90 bg-card bg-linear-to-r from-primary/40 to-primary/40 shadow-control ring-4 ring-primary/12 transition-transform group-hover:scale-110 group-data-[state=open]:scale-125",
  dotMuted: "size-4 rounded-full border border-foreground/40 bg-card bg-linear-to-r from-foreground/12 to-foreground/12 shadow-control ring-4 ring-foreground/8 transition-transform group-hover:scale-110 group-data-[state=open]:scale-125",
  card: "absolute bottom-full left-1/2 mb-3 hidden w-max max-w-56 -translate-x-1/2 flex-col gap-0.5 rounded-control border border-border bg-popover text-foreground px-3 py-2 text-start shadow-popup group-data-[state=open]:flex",
  cardTitle: "text-sm font-medium text-foreground",
  cardText: "text-xs text-muted-foreground",
};
// @end

export { classes };

/** Shows the map in `root`. Returns { update(options), destroy() }. */
export function initMap(root) {
  const d = root.dataset;
  const part = (name) => root.querySelector(`[data-midone-part="${name}"]`);
  const map = createMap(part("canvas"), { markers: d.markers ? JSON.parse(d.markers) : [], routes: d.routes ? JSON.parse(d.routes) : [], center: d.center ? JSON.parse(d.center) : undefined, zoom: d.zoom ? Number(d.zoom) : undefined, detailed: "detailed" in d, labels: d.labels !== "false" }, classes);
  part("zoom-in")?.addEventListener("click", map.zoomIn);
  part("zoom-out")?.addEventListener("click", map.zoomOut);
  part("fit")?.addEventListener("click", map.fit);
  return map;
}
