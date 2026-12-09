// Scroll Area: content that scrolls, with thin bars that show while you scroll or hover.
export const name = "scroll-area";

export const classes = {
  root: "relative overflow-hidden",
  viewport: "size-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
  content: "",
  scrollbar: "pointer-events-none relative m-1 flex rounded-full bg-accent opacity-0 transition-opacity duration-150 data-hover:pointer-events-auto data-hover:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0 data-[orientation=horizontal]:h-1.5 data-[orientation=vertical]:w-1.5 data-[orientation=horizontal]:[&:not([data-overflow-x])]:hidden data-[orientation=vertical]:[&:not([data-overflow-y])]:hidden",
  thumb: "rounded-[inherit] bg-muted-foreground/40 data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
  corner: "bg-transparent",
};

export const combinations = () => [];

export const snippets = (c) => `<!-- scroll area: give the root a height -->
<div data-midone="scroll-area" class="${c.root} h-72">
  <div data-midone-part="viewport" class="${c.viewport}">
    <div data-midone-part="content" class="${c.content}">Long content</div>
  </div>
  <div data-midone-part="scrollbar" data-orientation="vertical" class="${c.scrollbar}"><div data-midone-part="thumb" class="${c.thumb}"></div></div>
  <div data-midone-part="scrollbar" data-orientation="horizontal" class="${c.scrollbar}"><div data-midone-part="thumb" class="${c.thumb}"></div></div>
  <div data-midone-part="corner" class="${c.corner}"></div>
</div>`;
