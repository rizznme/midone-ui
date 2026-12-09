<script lang="ts">
  import Command from "../../registry/svelte/Command.svelte";
  import { COMMANDS } from "../components";
</script>

<div><Command items={COMMANDS} portal={false} /></div>
