// Avatar: a picture, or initials while it loads or when there is none.
export const name = "avatar";

export const classes = {
  root: "relative flex shrink-0 items-center justify-center overflow-hidden bg-foreground/5",
  size: { sm: "size-9 rounded-lg text-xs", md: "size-14 rounded-xl text-sm", lg: "size-20 rounded-2xl text-lg" },
  bordered: "border-3 border-transparent ring-1 ring-foreground/20",
  image: "absolute inset-0 size-full object-cover",
  fallback: "font-medium",
};

export const combinations = (c) => Object.values(c.size).map((s) => [c.root, s, c.bordered]);

export const snippets = (c) => `<!-- avatar: the initials show until the picture loads, or when it can't -->
<div data-midone="avatar" class="${c.root} ${c.size.md} ${c.bordered}">
  <img data-midone-part="image" src="/photo.jpg" alt="Rina Putri" class="${c.image}" />
  <span data-midone-part="fallback" class="${c.fallback}">RP</span>
</div>`;
