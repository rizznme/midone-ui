<script setup lang="ts">
import Alert from "../../registry/vue/Alert.vue";
import Button from "../../registry/vue/Button.vue";
</script>
<template>
  <div class="flex flex-col gap-3 max-w-lg">
    <Alert variant="primary" title="Store is live" closable>Buyers can order from now on.</Alert>
    <Alert variant="pending" look="outline" title="8 orders waiting">Confirm them to start packing.</Alert>
    <Alert variant="danger" look="flat">Payments are off until the bank account is checked.</Alert>
    <Alert variant="danger" look="outline" title="1 invoice is overdue: $214.92">
      <template #icon><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg></template>
      Their card was declined. Retry once they've topped up, or send a link to change card.
      <template #actions><Button size="sm" variant="danger">Retry payment</Button><Button size="sm" look="outline" variant="secondary">Send card link</Button></template>
    </Alert>
  </div>
</template>
