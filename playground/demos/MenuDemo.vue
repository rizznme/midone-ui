<script setup lang="ts">
import { ref } from "vue";
import Menu from "../../registry/vue/Menu.vue";
import Button from "../../registry/vue/Button.vue";
import { MENU, MENU_PICKED } from "../components";
const picked = ref({ ...MENU_PICKED });
</script>
<template>
  <div>
    <Menu v-model:picked="picked" :items="MENU">
      <template #trigger="{ props }"><Button v-bind="props" look="outline" variant="ghost">Actions</Button></template>
    </Menu>
  </div>
</template>
