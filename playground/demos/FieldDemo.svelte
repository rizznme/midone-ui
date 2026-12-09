<script lang="ts">
  import Field from "../../registry/svelte/Field.svelte";
  import Label from "../../registry/svelte/Label.svelte";
  import Input from "../../registry/svelte/Input.svelte";
  import NativeSelect from "../../registry/svelte/NativeSelect.svelte";
</script>

<div class="flex flex-col gap-5 max-w-md">
  <Field label="Email" for="f-email-svelte" description="Receipts go here."><Input id="f-email-svelte" placeholder="you@store.com" /></Field>
  <Field label="Phone" for="f-phone-svelte" error="Enter a phone number with its country code."><Input id="f-phone-svelte" aria-invalid="true" /></Field>
  <Field label="Country" for="f-country-svelte"><NativeSelect id="f-country-svelte" value="Malaysia"><option>Indonesia</option><option>Malaysia</option><option>Singapore</option></NativeSelect></Field>
  <Label for="f-email-svelte">A label on its own</Label>
</div>
