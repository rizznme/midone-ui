<script lang="ts">
  import Menu from "../../registry/svelte/Menu.svelte";
  import Button from "../../registry/svelte/Button.svelte";
  import { MENU, MENU_PICKED } from "../components";
  let picked = $state({ ...MENU_PICKED });
</script>

<div>
  <Menu items={MENU} bind:picked>
    {#snippet trigger(props)}<Button {...props} look="outline" variant="ghost">Actions</Button>{/snippet}
  </Menu>
</div>
