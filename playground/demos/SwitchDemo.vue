<script setup lang="ts">
import Switch from "../../registry/vue/Switch.vue";
</script>
<template>
  <div class="flex flex-col gap-3">
    <Switch label="Autopilot" />
    <Switch label="Shields" default-checked />
    <Switch label="Small" size="sm" />
    <Switch label="Locked" disabled />
  </div>
</template>
