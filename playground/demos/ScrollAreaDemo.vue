<script setup lang="ts">
import ScrollArea from "../../registry/vue/ScrollArea.vue";
import { ROWS } from "../components";
</script>
<template>
  <ScrollArea class="h-40 max-w-md rounded-box border border-border">
    <div class="flex flex-col"><div v-for="r in ROWS" :key="r" class="px-4 py-2 border-b border-border">{{ r }}</div></div>
  </ScrollArea>
</template>
