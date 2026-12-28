// Written by npm run sync from registry/core/map.ts: change it there.
// The map engine every stack's map uses: MapLibre with free OpenFreeMap tiles (no key),
// a light or dark style following the page, and markers drawn as HTML with the theme's
// classes, each opening a small card.
import "maplibre-gl/dist/maplibre-gl.css";
// Version 5: its worker is built in, so it runs under any bundler without setup.
import maplibregl from "maplibre-gl";

/** `muted`: a reference point (a store, a depot), drawn in grey so the points being looked at stand out. */
export type MapMarker = { lng: number; lat: number; title: string; description?: string; muted?: boolean };
/** A line from one place to another ([longitude, latitude] each), drawn as an arc: a flight, a
 *  delivery, an attack on its target. `muted`: in grey, like a muted marker. `opacity` (0 to 1):
 *  for lines that fade as they age. */
export type MapRoute = { from: [number, number]; to: [number, number]; muted?: boolean; opacity?: number };
export type MapOptions = {
  /** [longitude, latitude]. Without it, the map fits its markers. */
  center?: [number, number];
  zoom?: number;
  markers?: MapMarker[];
  routes?: MapRoute[];
  /** Your own map styles (any MapLibre style URL), light and dark. */
  styles?: { light: string; dark: string };
  /** Every layer of the style: small streets, rails, buildings, every place name. Off by
   *  default: the map keeps water, the main roads and the city names, so its markers lead. */
  detailed?: boolean;
  /** The map's own place names (true). Off, the markers carry the names, and none sits
   *  under a marker. */
  labels?: boolean;
};
export type MapClasses = { marker: string; dot: string; dotMuted: string; card: string; cardTitle: string; cardText: string };

// What a plain map leaves out of the OpenFreeMap styles (by layer id).
const DETAIL = /path|minor|pier|railway|boundary|building|aeroway|airport|highway-name|shield|waterway|landuse|landcover|park|label_other|label_village|label_town|label_state|label_country|water_name/;

// A route's arc: a curve bowed off the straight way by a fifth of its length, in points.
function arc([x0, y0]: [number, number], [x1, y1]: [number, number], steps = 48) {
  const cx = (x0 + x1) / 2 - (y1 - y0) * 0.2;
  const cy = Math.max(-80, Math.min(80, (y0 + y1) / 2 + (x1 - x0) * 0.2));
  const points: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, u = 1 - t;
    points.push([u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]);
  }
  return points;
}

export const MAP_STYLES = { light: "https://tiles.openfreemap.org/styles/positron", dark: "https://tiles.openfreemap.org/styles/dark" };

/** Shows the map in `container`. The controls call zoomIn, zoomOut and fit. */
export function createMap(container: HTMLElement, options: MapOptions, classes: MapClasses) {
  let current = options;
  const isDark = () => Boolean(container.closest(".dark"));
  const style = () => (isDark() ? (current.styles ?? MAP_STYLES).dark : (current.styles ?? MAP_STYLES).light);
  let dark = isDark();
  const map = new maplibregl.Map({ container, style: style(), center: current.center ?? [106.8456, -6.2088], zoom: current.zoom ?? 10, attributionControl: { compact: true } });

  let markers: maplibregl.Marker[] = [];
  const close = () => markers.forEach((m) => (m.getElement().dataset.state = "closed"));
  const place = () => {
    markers.forEach((m) => m.remove());
    markers = (current.markers ?? []).map((point) => {
      const el = document.createElement("button");
      el.type = "button";
      el.className = classes.marker;
      el.dataset.midonePart = "marker";
      el.dataset.state = "closed";
      el.setAttribute("aria-label", point.title);
      const dot = Object.assign(document.createElement("span"), { className: point.muted ? classes.dotMuted : classes.dot });
      const card = Object.assign(document.createElement("span"), { className: classes.card });
      card.dataset.midonePart = "marker-card";
      card.append(Object.assign(document.createElement("span"), { className: classes.cardTitle, textContent: point.title }));
      if (point.description) card.append(Object.assign(document.createElement("span"), { className: classes.cardText, textContent: point.description }));
      el.append(dot, card);
      el.addEventListener("click", (event) => {
        event.stopPropagation();
        const open = el.dataset.state !== "open";
        close();
        el.dataset.state = open ? "open" : "closed";
      });
      return new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat([point.lng, point.lat]).addTo(map);
    });
  };
  // Routes: one GeoJSON line each, in the theme's colors. MapLibre reads neither CSS variables nor
  // oklch, so a color is resolved on the page and read back as one painted pixel.
  const paint = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const colorOf = (css: string) => {
    const probe = document.createElement("span");
    probe.style.color = css;
    container.append(probe);
    const resolved = getComputedStyle(probe).color;
    probe.remove();
    if (!paint) return resolved;
    paint.clearRect(0, 0, 1, 1);
    paint.fillStyle = resolved;
    paint.fillRect(0, 0, 1, 1);
    const [r, g, b] = paint.getImageData(0, 0, 1, 1).data;
    return `rgb(${r}, ${g}, ${b})`;
  };
  const drawRoutes = () => {
    if (!map.isStyleLoaded()) return;
    const [line, muted] = [colorOf("var(--color-primary)"), colorOf("color-mix(in srgb, var(--color-foreground) 45%, transparent)")];
    const data = {
      type: "FeatureCollection" as const,
      features: (current.routes ?? []).map((route) => ({
        type: "Feature" as const,
        properties: { color: route.muted ? muted : line, opacity: route.opacity ?? 1 },
        geometry: { type: "LineString" as const, coordinates: arc(route.from, route.to) },
      })),
    };
    const source = map.getSource("midone-routes") as maplibregl.GeoJSONSource | undefined;
    if (source) return source.setData(data);
    map.addSource("midone-routes", { type: "geojson", data });
    // A soft glow under each line, then the line.
    map.addLayer({ id: "midone-routes-glow", type: "line", source: "midone-routes", layout: { "line-cap": "round" }, paint: { "line-color": ["get", "color"], "line-opacity": ["*", ["get", "opacity"], 0.25], "line-width": 6, "line-blur": 4 } });
    map.addLayer({ id: "midone-routes", type: "line", source: "midone-routes", layout: { "line-cap": "round" }, paint: { "line-color": ["get", "color"], "line-opacity": ["get", "opacity"], "line-width": 1.6 } });
  };
  // Each style that loads (the first, and dark mode's) starts without them.
  map.on("style.load", drawRoutes);

  const fit = (animate = true) => {
    const points = current.markers ?? [];
    if (current.center || points.length === 0) map.flyTo({ center: current.center ?? [106.8456, -6.2088], zoom: current.zoom ?? 10, animate });
    else if (points.length === 1) map.flyTo({ center: [points[0].lng, points[0].lat], zoom: current.zoom ?? 13, animate });
    else map.fitBounds(points.reduce((b, p) => b.extend([p.lng, p.lat]), new maplibregl.LngLatBounds()), { padding: 60, maxZoom: 14, animate });
  };
  place();
  if (!current.center) fit(false);
  // The credits start open; folded to their (i) they don't cover a small map.
  map.once("load", () => container.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show"));
  map.on("click", close);
  // A plain map: hide the detail layers, and the place names when asked, each time a style
  // loads (dark mode loads another).
  map.on("styledata", () => {
    for (const layer of map.getStyle()?.layers ?? []) {
      const hide = (!current.detailed && DETAIL.test(layer.id)) || (current.labels === false && layer.type === "symbol");
      if (hide && map.getLayoutProperty(layer.id, "visibility") !== "none") map.setLayoutProperty(layer.id, "visibility", "none");
    }
  });

  // Dark mode lives on <html> (or a parent): the map follows it.
  const watch = new MutationObserver(() => {
    if (isDark() === dark) return;
    dark = isDark();
    map.setStyle(style());
  });
  watch.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ["class"] });

  return {
    zoomIn: () => map.zoomIn(),
    zoomOut: () => map.zoomOut(),
    fit: () => fit(),
    update(next: MapOptions) {
      const moved = JSON.stringify(next.markers ?? []) !== JSON.stringify(current.markers ?? []);
      current = next;
      // Routes change often (a live feed); the markers are placed again only when they change.
      if (moved) place();
      drawRoutes();
    },
    destroy() {
      watch.disconnect();
      map.remove();
    },
  };
}
