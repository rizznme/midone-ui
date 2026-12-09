<script lang="ts">
  import Tabs from "../../registry/svelte/Tabs.svelte";
  import { TABS } from "../components";
</script>

<Tabs items={TABS}>
  {#snippet content(value)}<p class="p-2">{TABS.find((t) => t.value === value)?.text}</p>{/snippet}
</Tabs>
