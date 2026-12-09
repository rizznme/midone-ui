<script setup lang="ts">
import Breadcrumb from "../../registry/vue/Breadcrumb.vue";
import { CRUMBS, LONG_CRUMBS } from "../components";
</script>
<template><div class="flex flex-col gap-4"><Breadcrumb :items="CRUMBS" /><Breadcrumb :items="LONG_CRUMBS" :max="3" /></div></template>
