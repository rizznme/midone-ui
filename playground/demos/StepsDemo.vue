<script setup lang="ts">
import Steps from "../../registry/vue/Steps.vue";
import { SETUP } from "../components";
</script>
<template>
  <Steps :steps="SETUP" :default-step="1" class="max-w-xl" />
</template>
