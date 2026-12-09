<script lang="ts">
  import Sheet from "../../registry/svelte/Sheet.svelte";
  import Button from "../../registry/svelte/Button.svelte";
</script>

<div>
  <Sheet portal={false} title="Filters" description="Narrow the orders down.">
    {#snippet trigger(props)}<Button {...props} look="outline" variant="ghost">Filters</Button>{/snippet}
    {#snippet children(close)}<Button onclick={close}>Show 12 orders</Button>{/snippet}
  </Sheet>
</div>
