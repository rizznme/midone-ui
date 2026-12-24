<script lang="ts">
  import RangeHistogram from "../../registry/svelte/RangeHistogram.svelte";
  import { RATE_BARS, RATE_RANGE } from "../components";
  let range = $state<[number, number]>(RATE_RANGE);
</script>

<RangeHistogram bind:value={range} label="Nightly rate" bars={RATE_BARS} min={0} max={300} step={5} prefix="$" />
