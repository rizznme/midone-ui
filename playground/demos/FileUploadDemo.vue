<script setup lang="ts">
import FileUpload from "../../registry/vue/FileUpload.vue";
import { RECEIPTS } from "../components";
</script>
<template>
  <FileUpload label="Receipts" :accept="RECEIPTS" :max-files="5" hint="Pictures or PDFs, up to 5" name="receipts" class="max-w-md" />
</template>
