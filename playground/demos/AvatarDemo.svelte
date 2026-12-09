<script lang="ts">
  import Avatar from "../../registry/svelte/Avatar.svelte";
  import { PHOTO } from "../components";
</script>

<div class="flex items-end gap-4">
  <Avatar src={PHOTO} alt="Rina Putri" fallback="RP" size="sm" />
  <Avatar src={PHOTO} alt="Rina Putri" fallback="RP" />
  <Avatar fallback="ML" size="lg" />
  <Avatar fallback="SL" bordered={false} />
</div>
