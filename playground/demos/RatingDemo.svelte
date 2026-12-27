<script lang="ts">
  import Rating from "../../registry/svelte/Rating.svelte";
</script>

<div class="flex flex-col gap-5">
  <Rating label="How was it?" defaultValue={4} name="rating" />
  <Rating aria-label="Average score" defaultValue={3.5} allowHalf readOnly size="sm" name="average" />
</div>
