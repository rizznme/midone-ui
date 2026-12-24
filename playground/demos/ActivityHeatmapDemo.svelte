<script lang="ts">
  import ActivityHeatmap from "../../registry/svelte/ActivityHeatmap.svelte";
  import { HEATMAP_DAYS, HEATMAP_END } from "../components";
</script>

<ActivityHeatmap label="Orders" unit="orders" days={HEATMAP_DAYS} end={HEATMAP_END} />
