<script lang="ts">
  import Select from "../../registry/svelte/Select.svelte";
  import { PLANS, SIZES_T } from "../components";
</script>

<div class="flex flex-col gap-4 max-w-md">
  <Select label="Plan" placeholder="Pick a plan" items={PLANS} name="plan" />
  <Select label="Size" items={SIZES_T} defaultValue="m" size="lg" />
</div>
