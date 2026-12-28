<script lang="ts">
  import Menubar from "../../registry/svelte/Menubar.svelte";
  import { MENUBAR, MENUBAR_CHECKED, MENUBAR_PICKED } from "../components";
  let checked = $state([...MENUBAR_CHECKED]);
  let picked = $state({ ...MENUBAR_PICKED });
</script>

<Menubar menus={MENUBAR} bind:checked bind:picked />
