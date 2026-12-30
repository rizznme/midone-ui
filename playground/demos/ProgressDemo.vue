<script setup lang="ts">
import Progress from "../../registry/vue/Progress.vue";
import ProgressCircle from "../../registry/vue/ProgressCircle.vue";
</script>
<template>
  <div class="flex flex-col gap-5 max-w-md">
    <Progress :value="64" label="Upload" />
    <Progress :value="30" :max="40" label="Storage" />
    <div class="flex items-center gap-4"><ProgressCircle :value="64" size="sm" label="Profile complete" /><ProgressCircle :value="25" label="Storage used" /><ProgressCircle :value="90" size="lg" label="Goal" /></div>
  </div>
</template>
