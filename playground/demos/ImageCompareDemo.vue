<script setup lang="ts">
import ImageCompare from "../../registry/vue/ImageCompare.vue";
import { COMPARE_BEFORE, COMPARE_AFTER, COMPARE_CLASS } from "../components";
</script>
<template>
  <ImageCompare :class="COMPARE_CLASS" :before="COMPARE_BEFORE" :after="COMPARE_AFTER" />
</template>
