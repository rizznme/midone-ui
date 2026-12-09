<script lang="ts">
  import Slider from "../../registry/svelte/Slider.svelte";
</script>

<div class="flex flex-col gap-6 max-w-md">
  <Slider label="Volume" defaultValue={40} name="volume" />
  <Slider label="Price" defaultValue={[20, 80]} />
  <Slider label="Locked" defaultValue={60} disabled />
</div>
