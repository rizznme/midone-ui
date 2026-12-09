<script setup lang="ts">
import Dialog from "../../registry/vue/Dialog.vue";
import Button from "../../registry/vue/Button.vue";
</script>
<template>
  <div>
    <Dialog :portal="false" title="Delete this file?" description="It goes for good, with its history.">
      <template #trigger="{ props }"><Button v-bind="props" variant="danger">Delete file</Button></template>
      <template #default="{ close }">
        <div class="flex justify-end gap-2">
          <Button look="outline" variant="ghost" @click="close">Cancel</Button>
          <Button variant="danger" @click="close">Delete</Button>
        </div>
      </template>
    </Dialog>
  </div>
</template>
