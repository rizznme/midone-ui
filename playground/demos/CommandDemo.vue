<script setup lang="ts">
import Command from "../../registry/vue/Command.vue";
import { COMMANDS } from "../components";
</script>
<template><div><Command :items="COMMANDS" :portal="false" /></div></template>
