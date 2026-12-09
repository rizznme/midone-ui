<script lang="ts">
  import Accordion from "../../registry/svelte/Accordion.svelte";
  import { FAQ } from "../components";
</script>

<div class="flex flex-col gap-6 max-w-lg">
  <Accordion items={FAQ} defaultValue={["shipping"]}>{#snippet content(value)}{FAQ.find((f) => f.value === value)?.text}{/snippet}</Accordion>
  <Accordion items={FAQ} variant="boxed" multiple>{#snippet content(value)}{FAQ.find((f) => f.value === value)?.text}{/snippet}</Accordion>
</div>
