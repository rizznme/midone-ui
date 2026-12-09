<script lang="ts">
  import Menu from "../../registry/svelte/Menu.svelte";
  import Button from "../../registry/svelte/Button.svelte";
  import { MENU } from "../components";
</script>

<div>
  <Menu items={MENU}>
    {#snippet trigger(props)}<Button {...props} look="outline" variant="ghost">Actions</Button>{/snippet}
  </Menu>
</div>
