<script lang="ts">
  import ElasticSlider from "../../registry/svelte/ElasticSlider.svelte";
  import { VOLUME } from "../components";
  let volume = $state(VOLUME);
</script>

<ElasticSlider bind:value={volume} label="Volume" suffix="%" />
