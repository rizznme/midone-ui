<script setup lang="ts">
import MapView from "../../registry/vue/MapView.vue";
import { STORES } from "../components";
</script>
<template>
  <MapView :markers="STORES" />
</template>
