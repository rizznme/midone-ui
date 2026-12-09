// Field: a label over a control, with a hint under it and an error that replaces the hint.
// Label is the label on its own.
export const name = "field";

export const classes = {
  root: "flex w-full flex-col gap-2 data-invalid:[&_[data-part=label]]:text-danger",
  label: "font-medium",
  description: "text-sm leading-normal text-muted-foreground",
  error: "text-sm text-danger",
};

export const combinations = () => [];

export const snippets = (c) => `<!-- field: give the control an id and the label its for -->
<div data-midone="field" class="${c.root}">
  <label data-part="label" for="email" class="${c.label}">Email</label>
  <input id="email" type="email" />
  <p data-part="description" class="${c.description}">Receipts go here.</p>
</div>

<!-- with an error: data-invalid on the root, aria-invalid on the control -->
<div data-midone="field" data-invalid class="${c.root}">
  <label data-part="label" for="phone" class="${c.label}">Phone</label>
  <input id="phone" type="tel" aria-invalid="true" />
  <p data-part="error" class="${c.error}">Enter a phone number with its country code.</p>
</div>`;
