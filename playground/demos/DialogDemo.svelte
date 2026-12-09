<script lang="ts">
  import Dialog from "../../registry/svelte/Dialog.svelte";
  import Button from "../../registry/svelte/Button.svelte";
</script>

<div>
  <Dialog portal={false} title="Delete this file?" description="It goes for good, with its history.">
    {#snippet trigger(props)}<Button {...props} variant="danger">Delete file</Button>{/snippet}
    {#snippet children(close)}
      <div class="flex justify-end gap-2">
        <Button look="outline" variant="ghost" onclick={close}>Cancel</Button>
        <Button variant="danger" onclick={close}>Delete</Button>
      </div>
    {/snippet}
  </Dialog>
</div>
