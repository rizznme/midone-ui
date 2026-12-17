// Map: MapLibre with free tiles, our own zoom buttons, and markers that open a card.
import { focus } from "./_parts.js";

export const name = "map";

const control = `flex size-8 cursor-pointer items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground ${focus} focus-visible:ring-inset [&>svg]:size-4`;
export const classes = {
  root: "relative isolate h-80 w-full overflow-hidden rounded-box border border-border bg-muted",
  // MapLibre makes it position: relative; it fills the root.
  canvas: "size-full",
  controls: "absolute end-3 top-3 z-10 flex flex-col divide-y divide-border overflow-hidden rounded-control border border-border bg-popover shadow-popup",
  control,
  marker: "group flex size-4 cursor-pointer items-center justify-center rounded-full outline-none",
  // Drawn like the charts' blocks: a light fill inside a fine line, on the card color.
  dot: "size-4 rounded-full border border-primary/90 bg-card bg-linear-to-r from-primary/40 to-primary/40 shadow-control ring-4 ring-primary/12 transition-transform group-hover:scale-110 group-data-[state=open]:scale-125",
  // A reference point (muted: true): the same drawing in the foreground's grey.
  dotMuted: "size-4 rounded-full border border-foreground/40 bg-card bg-linear-to-r from-foreground/12 to-foreground/12 shadow-control ring-4 ring-foreground/8 transition-transform group-hover:scale-110 group-data-[state=open]:scale-125",
  card: "absolute bottom-full left-1/2 mb-3 hidden w-max max-w-56 -translate-x-1/2 flex-col gap-0.5 rounded-control border border-border bg-popover text-foreground px-3 py-2 text-start shadow-popup group-data-[state=open]:flex",
  cardTitle: "text-sm font-medium text-foreground",
  cardText: "text-xs text-muted-foreground",
};

export const combinations = () => [];

const PLUS = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>';
const MINUS = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>';
const FIT = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3"/></svg>';

export const snippets = (c) => `<!-- map: markers in data-markers (JSON), each { lng, lat, title, description, muted }
     (muted: a reference point drawn in grey, like the store a delivery is measured from).
     Optional data-center ("[106.84, -6.21]") and data-zoom; without a center it fits the markers.
     data-detailed shows every layer (small streets, rails, buildings); data-labels="false" hides
     the map's own place names, so the markers carry them. Leave out the controls for a small map. -->
<div data-midone="map" data-markers='[{"lng":106.8227,"lat":-6.1944,"title":"Jakarta store","description":"Open 9 to 21"},{"lng":106.8456,"lat":-6.2297,"title":"Warehouse"}]' class="${c.root}">
  <div data-midone-part="canvas" class="${c.canvas}"></div>
  <div data-midone-part="controls" class="${c.controls}">
    <button type="button" data-midone-part="zoom-in" aria-label="Zoom in" class="${c.control}">${PLUS}</button>
    <button type="button" data-midone-part="zoom-out" aria-label="Zoom out" class="${c.control}">${MINUS}</button>
    <button type="button" data-midone-part="fit" aria-label="Show all" class="${c.control}">${FIT}</button>
  </div>
</div>`;
