<script setup lang="ts">
import Rating from "../../registry/vue/Rating.vue";
</script>
<template>
  <div class="flex flex-col gap-5">
    <Rating label="How was it?" :default-value="4" name="rating" />
    <Rating aria-label="Average score" :default-value="3.5" allow-half read-only size="sm" name="average" />
  </div>
</template>
