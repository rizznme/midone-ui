<script lang="ts">
  import AnimatedNumber from "../../registry/svelte/AnimatedNumber.svelte";
  import Button from "../../registry/svelte/Button.svelte";
  import { COUNT_START, TOTALS, USD, COUNT_CLASS, TOTAL_CLASS } from "../components";
  let count = $state(COUNT_START);
  let i = $state(0);
</script>

<div class="flex flex-col gap-6">
  <div class="flex items-center gap-3">
    <Button look="outline" size="sm" aria-label="One less" onclick={() => count--}>−</Button>
    <AnimatedNumber value={count} class={COUNT_CLASS} />
    <Button look="outline" size="sm" aria-label="One more" onclick={() => count++}>+</Button>
  </div>
  <div class="flex items-center gap-3">
    <AnimatedNumber value={TOTALS[i]} format={USD} class={TOTAL_CLASS} />
    <Button look="flat" size="sm" onclick={() => (i = (i + 1) % TOTALS.length)}>Next total</Button>
  </div>
</div>
