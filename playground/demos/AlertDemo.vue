<script setup lang="ts">
import Alert from "../../registry/vue/Alert.vue";
</script>
<template>
  <div class="flex flex-col gap-3 max-w-lg">
    <Alert variant="primary" title="Store is live" closable>Buyers can order from now on.</Alert>
    <Alert variant="pending" look="outline" title="8 orders waiting">Confirm them to start packing.</Alert>
    <Alert variant="danger" look="flat">Payments are off until the bank account is checked.</Alert>
  </div>
</template>
