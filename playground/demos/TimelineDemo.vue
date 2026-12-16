<script setup lang="ts">
import Timeline from "../../registry/vue/Timeline.vue";
import { TIMELINE } from "../components";
</script>
<template>
  <div class="max-w-sm"><Timeline :items="TIMELINE" /></div>
</template>
