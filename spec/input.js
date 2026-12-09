// Input and Textarea: one field look, two elements.
export const name = "input";

export const classes = {
  input: {
    base: "flex w-full min-w-0 rounded-xl border border-foreground/15 bg-background px-3 shadow-sm/5 backdrop-blur-lg transition-[color,box-shadow] outline-none placeholder:text-foreground/60 selection:bg-foreground/70 selection:text-background focus-visible:border-foreground/30 focus-visible:ring-3 focus-visible:ring-foreground/10 aria-invalid:border-danger aria-invalid:ring-danger/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 file:me-3 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
    size: { sm: "h-8 text-xs", md: "h-9 text-sm", lg: "h-10 text-base", xl: "h-12 text-lg" },
  },
  textarea: {
    base: "flex w-full field-sizing-content rounded-xl border border-foreground/15 bg-background px-3 py-2 shadow-sm/5 backdrop-blur-lg transition-[color,box-shadow] outline-none placeholder:text-foreground/60 selection:bg-foreground/70 selection:text-background focus-visible:border-foreground/30 focus-visible:ring-3 focus-visible:ring-foreground/10 aria-invalid:border-danger aria-invalid:ring-danger/20 disabled:cursor-not-allowed disabled:opacity-50",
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
