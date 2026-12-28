<script setup lang="ts">
import { ref } from "vue";
import Menubar from "../../registry/vue/Menubar.vue";
import { MENUBAR, MENUBAR_CHECKED, MENUBAR_PICKED } from "../components";
const checked = ref([...MENUBAR_CHECKED]);
const picked = ref({ ...MENUBAR_PICKED });
</script>
<template>
  <Menubar v-model:checked="checked" v-model:picked="picked" :menus="MENUBAR" />
</template>
