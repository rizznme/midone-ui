<script lang="ts">
  import TagsInput from "../../registry/svelte/TagsInput.svelte";
  import { LABELS } from "../components";
</script>

<TagsInput label="Labels" defaultValue={LABELS} placeholder="Add a label" name="labels" class="max-w-sm" />
