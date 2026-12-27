<script lang="ts">
  import HoverCard from "../../registry/svelte/HoverCard.svelte";
</script>

<div>
  <HoverCard>
    {#snippet trigger(props)}<a {...props} href="#amara" class="text-sm font-medium underline underline-offset-4">Amara Nwosu</a>{/snippet}
    <p class="text-sm font-medium">Amara Nwosu</p>
    <p class="mt-1 text-[13px] text-muted-foreground">Head of finance, Lagos. Approves refunds over $500.</p>
  </HoverCard>
</div>
