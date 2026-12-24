// Avatar: a picture, or initials while it loads or when there is none.
export const name = "avatar";

export const classes = {
  root: "relative flex shrink-0 items-center justify-center overflow-hidden bg-muted",
  size: { sm: "size-9 rounded-item text-xs", md: "size-14 rounded-control text-sm", lg: "size-20 rounded-box text-lg" },
  // A fine ring standing a little off the picture, the gap in the card's color.
  bordered: "ring-1 ring-border ring-offset-2 ring-offset-card",
  // Fades in over the initials once it has loaded.
  image: "absolute inset-0 size-full object-cover transition-[opacity,display] duration-300 ease-out transition-discrete starting:opacity-0",
  fallback: "font-medium",
};

export const combinations = (c) => Object.values(c.size).map((s) => [c.root, s, c.bordered]);

export const snippets = (c) => `<!-- avatar: the initials show until the picture loads, or when it can't -->
<div data-midone="avatar" class="${c.root} ${c.size.md} ${c.bordered}">
  <img data-midone-part="image" src="/photo.jpg" alt="Rina Putri" class="${c.image}" />
  <span data-midone-part="fallback" class="${c.fallback}">RP</span>
</div>`;
