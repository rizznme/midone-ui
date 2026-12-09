<script setup lang="ts">
import Table from "../../registry/vue/Table.vue";
import { COLUMNS, ORDERS } from "../components";
</script>
<template>
  <div class="flex flex-col gap-6">
    <Table :columns="COLUMNS" :rows="ORDERS" />
    <Table :columns="COLUMNS" :rows="ORDERS" variant="boxed" raised="single" />
  </div>
</template>
