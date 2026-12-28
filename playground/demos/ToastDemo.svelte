<script lang="ts">
  import Toaster from "../../registry/svelte/Toaster.svelte";
  import { toaster } from "../../registry/svelte/toaster";
  import Button from "../../registry/svelte/Button.svelte";
  import { PHOTO } from "../components";
  const notify = () => toaster.create({ title: "Saved", description: "Your store is updated.", type: "success" });
  const message = () => toaster.create({ title: "Rina Putri", description: "Can we move the tasting to Friday?", meta: { image: PHOTO }, action: { label: "Reply", onClick: () => {} } });
</script>

<div><Button onclick={notify}>Notify</Button><Button look="outline" variant="ghost" onclick={message}>Message</Button><Toaster /></div>
