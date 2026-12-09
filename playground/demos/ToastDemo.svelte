<script lang="ts">
  import Toaster from "../../registry/svelte/Toaster.svelte";
  import { toaster } from "../../registry/svelte/toaster";
  import Button from "../../registry/svelte/Button.svelte";
  const notify = () => toaster.create({ title: "Saved", description: "Your store is updated.", type: "success" });
</script>

<div><Button onclick={notify}>Notify</Button><Toaster /></div>
