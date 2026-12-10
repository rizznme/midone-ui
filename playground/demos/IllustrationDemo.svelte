<script lang="ts">
  import Illustration from "../../registry/svelte/Illustration.svelte";
  import { DISHES } from "../components";
</script>

<div class="flex flex-col gap-6">
  <div class="flex flex-wrap gap-3">
    {#each DISHES as d (d)}<Illustration name={d} />{/each}
  </div>
  <div class="flex items-end gap-4">
    <Illustration name="burger" size="sm" />
    <Illustration name="burger" />
    <Illustration name="burger" size="lg" />
    <Illustration name="burger" size="xl" />
  </div>
</div>
