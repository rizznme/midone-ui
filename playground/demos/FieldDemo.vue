<script setup lang="ts">
import Field from "../../registry/vue/Field.vue";
import Label from "../../registry/vue/Label.vue";
import Input from "../../registry/vue/Input.vue";
import NativeSelect from "../../registry/vue/NativeSelect.vue";
</script>
<template>
  <div class="flex flex-col gap-5 max-w-md">
    <Field label="Email" for="f-email-vue" description="Receipts go here."><Input id="f-email-vue" placeholder="you@store.com" /></Field>
    <Field label="Phone" for="f-phone-vue" error="Enter a phone number with its country code."><Input id="f-phone-vue" aria-invalid="true" /></Field>
    <Field label="Country" for="f-country-vue"><NativeSelect id="f-country-vue" model-value="Malaysia"><option>Indonesia</option><option>Malaysia</option><option>Singapore</option></NativeSelect></Field>
    <Label for="f-email-vue">A label on its own</Label>
  </div>
</template>
