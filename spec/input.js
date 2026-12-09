// Input and Textarea: one field look, two elements.
import { field, fieldSize } from "./_parts.js";

export const name = "input";

export const classes = {
  input: {
    base: `${field} file:me-3 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground`,
    size: fieldSize,
  },
  textarea: {
    base: `${field} field-sizing-content py-2`,
    size: { sm: "min-h-12 text-xs", md: "min-h-16 text-sm" },
  },
};

export const combinations = (c) => [
  ...Object.values(c.input.size).map((s) => [c.input.base, s]),
  ...Object.values(c.textarea.size).map((s) => [c.textarea.base, s]),
];

export const snippets = (c) =>
  [
    "<!-- input -->",
    ...Object.entries(c.input.size).map(([k, s]) => `<input type="text" data-midone="input" placeholder="Size ${k}" class="${c.input.base} ${s}" />`),
    "",
    "<!-- textarea -->",
    ...Object.entries(c.textarea.size).map(([k, s]) => `<textarea data-midone="textarea" placeholder="Size ${k}" class="${c.textarea.base} ${s}"></textarea>`),
  ].join("\n");
