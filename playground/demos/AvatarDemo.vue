<script setup lang="ts">
import Avatar from "../../registry/vue/Avatar.vue";
import { PHOTO } from "../components";
</script>
<template>
  <div class="flex items-end gap-4">
    <Avatar :src="PHOTO" alt="Rina Putri" fallback="RP" size="sm" />
    <Avatar :src="PHOTO" alt="Rina Putri" fallback="RP" />
    <Avatar fallback="ML" size="lg" />
    <Avatar fallback="SL" :bordered="false" />
  </div>
</template>
