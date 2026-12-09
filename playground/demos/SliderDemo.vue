<script setup lang="ts">
import Slider from "../../registry/vue/Slider.vue";
</script>
<template>
  <div class="flex flex-col gap-6 max-w-md">
    <Slider label="Volume" :default-value="40" name="volume" />
    <Slider label="Price" :default-value="[20, 80]" />
    <Slider label="Locked" :default-value="60" disabled />
  </div>
</template>
