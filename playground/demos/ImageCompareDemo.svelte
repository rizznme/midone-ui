<script lang="ts">
  import ImageCompare from "../../registry/svelte/ImageCompare.svelte";
  import { COMPARE_BEFORE, COMPARE_AFTER, COMPARE_CLASS } from "../components";
</script>

<ImageCompare class={COMPARE_CLASS} before={COMPARE_BEFORE} after={COMPARE_AFTER} />
