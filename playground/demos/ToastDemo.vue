<script setup lang="ts">
import Toaster from "../../registry/vue/Toaster.vue";
import { toaster } from "../../registry/vue/toaster";
import Button from "../../registry/vue/Button.vue";
const notify = () => toaster.create({ title: "Saved", description: "Your store is updated.", type: "success" });
</script>
<template>
  <div><Button @click="notify">Notify</Button><Toaster /></div>
</template>
