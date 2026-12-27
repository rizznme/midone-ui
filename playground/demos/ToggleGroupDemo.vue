<script setup lang="ts">
import ToggleGroup from "../../registry/vue/ToggleGroup.vue";
import { STYLES, VIEWS } from "../components";
</script>
<template>
  <div class="flex flex-col items-start gap-4">
    <ToggleGroup aria-label="View" :items="VIEWS" :default-value="['list']" />
    <ToggleGroup aria-label="Text style" :items="STYLES" multiple :default-value="['bold']" />
  </div>
</template>
