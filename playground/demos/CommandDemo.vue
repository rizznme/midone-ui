<script setup lang="ts">
import Command from "../../registry/vue/Command.vue";
import { COMMANDS } from "../components";
</script>
<template><div><Command :items="COMMANDS" filters :limit="2" :portal="false" /></div></template>
