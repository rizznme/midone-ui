<script lang="ts">
  import Skeleton from "../../registry/svelte/Skeleton.svelte";
</script>

<div class="flex items-center gap-3" role="status" aria-busy="true" aria-label="Loading">
  <Skeleton circle class="size-10" />
  <div class="flex flex-col gap-2">
    <Skeleton class="h-4 w-48" />
    <Skeleton class="h-4 w-32" />
  </div>
</div>
