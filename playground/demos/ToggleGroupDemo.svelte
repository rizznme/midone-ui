<script lang="ts">
  import ToggleGroup from "../../registry/svelte/ToggleGroup.svelte";
  import { STYLES, VIEWS } from "../components";
</script>

<div class="flex flex-col items-start gap-4">
  <ToggleGroup aria-label="View" items={VIEWS} defaultValue={["list"]} />
  <ToggleGroup aria-label="Text style" items={STYLES} multiple defaultValue={["bold"]} />
</div>
