<script lang="ts">
  import FloatingPanel from "../../registry/svelte/FloatingPanel.svelte";
  import Button from "../../registry/svelte/Button.svelte";
</script>

<div>
  <FloatingPanel portal={false} title="Notes" description="Kept beside your work" defaultSize={{ width: 320, height: 240 }}>
    {#snippet trigger(props)}<Button {...props} look="outline" variant="secondary">Open notes</Button>{/snippet}
    <p class="p-4 text-sm text-muted-foreground">Drag the header to move it, an edge to resize it.</p>
  </FloatingPanel>
</div>
