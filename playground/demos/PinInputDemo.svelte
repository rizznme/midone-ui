<script lang="ts">
  import PinInput from "../../registry/svelte/PinInput.svelte";
</script>

<div class="flex flex-col gap-5">
  <PinInput label="Sign-in code" name="code" />
  <PinInput label="PIN" length={4} size="sm" mask defaultValue="12" name="pin" />
</div>
