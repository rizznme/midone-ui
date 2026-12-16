<script setup lang="ts">
import FloatingPanel from "../../registry/vue/FloatingPanel.vue";
import Button from "../../registry/vue/Button.vue";
</script>
<template>
  <div>
    <FloatingPanel :portal="false" title="Notes" description="Kept beside your work" :default-size="{ width: 320, height: 240 }">
      <template #trigger="{ props }"><Button v-bind="props" look="outline" variant="secondary">Open notes</Button></template>
      <p class="p-4 text-sm text-muted-foreground">Drag the header to move it, an edge to resize it.</p>
    </FloatingPanel>
  </div>
</template>
