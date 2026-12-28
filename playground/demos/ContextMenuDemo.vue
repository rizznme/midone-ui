<script setup lang="ts">
import ContextMenu from "../../registry/vue/ContextMenu.vue";
import { CONTEXT_MENU } from "../components";
</script>
<template>
  <div>
    <ContextMenu :items="CONTEXT_MENU">
      <template #trigger="{ props }"><div v-bind="props" class="flex h-32 items-center justify-center rounded-box border border-dashed border-border text-muted-foreground">Right click here</div></template>
    </ContextMenu>
  </div>
</template>
