<script lang="ts">
  import Button from "../../registry/svelte/Button.svelte";
  import { BUTTON_LOOKS, BUTTON_SIZES, BUTTON_VARIANTS, label } from "../components";
</script>

<div class="flex flex-col gap-3">
  {#each BUTTON_LOOKS as look (look)}
    <div class="flex flex-wrap gap-2">
      {#each BUTTON_VARIANTS as v (v)}<Button {look} variant={v}>{label(v)}</Button>{/each}
    </div>
  {/each}
  <div class="flex flex-wrap items-center gap-2">
    {#each BUTTON_SIZES as s (s)}<Button size={s}>Size {s}</Button>{/each}
  </div>
</div>
