<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { cn } from "./cn";
import { createMap, type MapMarker, type MapRoute } from "./map-core";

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

// controls: the zoom and Show all buttons (true); a small map reads better without them.
// detailed: every layer of the style (small streets, rails, buildings).
// labels: the map's own place names (true); off, the markers carry the names.
const props = withDefaults(defineProps<{ center?: [number, number]; zoom?: number; markers?: MapMarker[]; routes?: MapRoute[]; styles?: { light: string; dark: string }; controls?: boolean; detailed?: boolean; labels?: boolean; class?: string }>(), { controls: true, labels: true });
const el = ref<HTMLDivElement>();
let map: ReturnType<typeof createMap> | null = null;
const options = () => ({ center: props.center, zoom: props.zoom, markers: props.markers, routes: props.routes, styles: props.styles, detailed: props.detailed, labels: props.labels });
onMounted(() => (map = createMap(el.value!, options(), classes)));
watch(() => JSON.stringify([props.markers ?? [], props.routes ?? []]), () => map?.update(options()));
onBeforeUnmount(() => map?.destroy());
</script>

<!-- <MapView :markers="[{ lng: 106.82, lat: -6.19, title: 'Jakarta store', description: 'Open 9 to 21' }]" class="h-96" /> -->
<template>
  <div data-midone="map" :class="cn(classes.root, props.class)">
    <div ref="el" :class="classes.canvas" />
    <div v-if="controls" :class="classes.controls">
      <button type="button" aria-label="Zoom in" :class="classes.control" @click="map?.zoomIn()">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
      </button>
      <button type="button" aria-label="Zoom out" :class="classes.control" @click="map?.zoomOut()">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14" /></svg>
      </button>
      <button type="button" aria-label="Show all" :class="classes.control" @click="map?.fit()">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><circle cx="12" cy="12" r="3" /></svg>
      </button>
    </div>
  </div>
</template>
