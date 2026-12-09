<script lang="ts">
  import FileIcon from "../../registry/svelte/FileIcon.svelte";
  import { FILES, PHOTO } from "../components";
</script>

<div class="flex flex-col gap-6">
  <div class="flex flex-wrap items-end gap-5">
    {#each FILES as f (f)}<FileIcon name={f} />{/each}
    <FileIcon src={PHOTO} name="avatar.svg" />
    <FileIcon folder />
  </div>
  <div class="flex items-end gap-5">
    <FileIcon name="a.pdf" size="sm" />
    <FileIcon name="a.pdf" />
    <FileIcon name="a.pdf" size="lg" />
    <FileIcon folder size="lg" />
  </div>
</div>
