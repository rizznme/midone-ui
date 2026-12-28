<script lang="ts">
  import ContextMenu from "../../registry/svelte/ContextMenu.svelte";
  import { CONTEXT_MENU } from "../components";
</script>

<div>
  <ContextMenu items={CONTEXT_MENU}>
    {#snippet trigger(props)}<div {...props} class="{props.class} flex h-32 items-center justify-center rounded-box border border-dashed border-border text-muted-foreground">Right click here</div>{/snippet}
  </ContextMenu>
</div>
