<script lang="ts">
  import Timeline from "../../registry/svelte/Timeline.svelte";
  import { TIMELINE } from "../components";
</script>

{#snippet receipt(_: unknown, i: number)}{#if i === 1}<span class="rounded-item border border-border px-2 py-1 text-xs">receipt-0412.pdf</span>{/if}{/snippet}

<div class="flex max-w-sm flex-col gap-8"><Timeline items={TIMELINE} /><Timeline items={TIMELINE} extra={receipt} /></div>
