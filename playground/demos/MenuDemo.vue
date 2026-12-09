<script setup lang="ts">
import Menu from "../../registry/vue/Menu.vue";
import Button from "../../registry/vue/Button.vue";
import { MENU } from "../components";
</script>
<template>
  <div>
    <Menu :items="MENU">
      <template #trigger="{ props }"><Button v-bind="props" look="outline" variant="ghost">Actions</Button></template>
    </Menu>
  </div>
</template>
