<script lang="ts">
  import FileUpload from "../../registry/svelte/FileUpload.svelte";
  import { RECEIPTS } from "../components";
</script>

<FileUpload label="Receipts" accept={RECEIPTS} maxFiles={5} hint="Pictures or PDFs, up to 5" name="receipts" class="max-w-md" />
