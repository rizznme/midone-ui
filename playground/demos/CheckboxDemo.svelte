<script lang="ts">
  import Checkbox from "../../registry/svelte/Checkbox.svelte";
  import RadioGroup from "../../registry/svelte/RadioGroup.svelte";
  import { PLANS, SIZES_T } from "../components";
</script>

<div class="flex flex-col gap-6">
  <div class="flex flex-col gap-3">
    <Checkbox label="Accept the terms" />
    <Checkbox label="Remember me" defaultChecked />
    <Checkbox label="Select all" defaultChecked="indeterminate" />
    <Checkbox label="Locked" disabled />
  </div>
  <RadioGroup label="Plan" items={PLANS} defaultValue="monthly" name="plan" />
  <RadioGroup label="Size" items={SIZES_T} orientation="horizontal" name="size" />
</div>
