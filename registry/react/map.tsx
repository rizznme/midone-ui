import { useLayoutEffect, useEffect, useRef } from "react";
import { cn } from "./cn";
import { createMap, type MapOptions } from "./map-core";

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
} as const;
// @end

export type { MapMarker, MapRoute } from "./map-core";
export type MapViewProps = MapOptions & {
  /** The zoom and Show all buttons (true); a small map reads better without them. */
  controls?: boolean;
  className?: string;
};

/** <MapView markers={[{ lng: 106.82, lat: -6.19, title: "Jakarta store", description: "Open 9 to 21" }]} className="h-96" /> */
export function MapView({ className, controls = true, ...options }: MapViewProps) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<ReturnType<typeof createMap> | null>(null);
  const data = JSON.stringify([options.markers ?? [], options.routes ?? []]);
  // The options of the latest render: made with the first, drawn again with the newest when the markers change.
  const latest = useRef(options);
  useLayoutEffect(() => {
    latest.current = options;
  });
  useEffect(() => {
    map.current = createMap(el.current!, latest.current, classes);
    return () => map.current?.destroy();
  }, []);
  useEffect(() => {
    map.current?.update(latest.current);
  }, [data]);
  return (
    <div data-midone="map" className={cn(classes.root, className)}>
      <div ref={el} className={classes.canvas} />
      {controls && (
      <div className={classes.controls}>
        <button type="button" aria-label="Zoom in" onClick={() => map.current?.zoomIn()} className={classes.control}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
        </button>
        <button type="button" aria-label="Zoom out" onClick={() => map.current?.zoomOut()} className={classes.control}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /></svg>
        </button>
        <button type="button" aria-label="Show all" onClick={() => map.current?.fit()} className={classes.control}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><circle cx="12" cy="12" r="3" /></svg>
        </button>
      </div>
      )}
    </div>
  );
}
