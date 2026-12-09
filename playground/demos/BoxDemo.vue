<script setup lang="ts">
import Box from "../../registry/vue/Box.vue";
import Separator from "../../registry/vue/Separator.vue";
</script>
<template>
  <div class="flex flex-col gap-6 max-w-lg">
    <Box>Sales this month</Box>
    <Box raised="single">Orders today</Box>
    <Box raised="double">Customers</Box>
    <div class="flex h-10 items-center gap-4"><span>Left</span><Separator orientation="vertical" /><span>Right</span></div>
    <Separator />
  </div>
</template>
