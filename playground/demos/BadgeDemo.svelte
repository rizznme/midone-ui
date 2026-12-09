<script lang="ts">
  import Badge from "../../registry/svelte/Badge.svelte";
  import { BUTTON_LOOKS, BUTTON_VARIANTS, label } from "../components";
</script>

<div class="flex flex-col gap-2">
  {#each BUTTON_LOOKS as look (look)}
    <div class="flex flex-wrap gap-2">{#each BUTTON_VARIANTS as v (v)}<Badge {look} variant={v}>{label(v)}</Badge>{/each}</div>
  {/each}
</div>
