<script lang="ts">
  import Popover from "../../registry/svelte/Popover.svelte";
  import Tooltip from "../../registry/svelte/Tooltip.svelte";
  import Button from "../../registry/svelte/Button.svelte";
</script>

<div class="flex gap-3">
  <div><Popover title="Share this store" description="Anyone with the link can see it.">
    {#snippet trigger(props)}<Button {...props} look="outline" variant="ghost">Share</Button>{/snippet}
    {#snippet children(close)}<Button size="sm" onclick={close}>Copy link</Button>{/snippet}
  </Popover></div>
  <div><Tooltip content="Saves without closing">{#snippet trigger(props)}<Button {...props}>Save</Button>{/snippet}</Tooltip></div>
</div>
