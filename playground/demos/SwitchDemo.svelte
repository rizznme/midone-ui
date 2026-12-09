<script lang="ts">
  import Switch from "../../registry/svelte/Switch.svelte";
</script>

<div class="flex flex-col gap-3">
  <Switch label="Autopilot" />
  <Switch label="Shields" defaultChecked />
  <Switch label="Small" size="sm" />
  <Switch label="Locked" disabled />
</div>
