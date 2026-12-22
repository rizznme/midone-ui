// Scroll Area: content that scrolls, with thin bars that show while you scroll or hover.
export const name = "scroll-area";

export const classes = {
  root: "relative overflow-hidden",
  // peer: the fades below read the viewport's data-overflow-y and data-at-top / data-at-bottom,
  // which Zag keeps current. Zag sets neither edge when nothing overflows, so a fade shows only
  // where there is more to scroll to, never over content that fits.
  viewport: "peer size-full outline-none [scrollbar-width:none] focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset [&::-webkit-scrollbar]:hidden",
  content: "",
  scrollbar: "pointer-events-none relative z-20 m-1 flex rounded-full bg-accent opacity-0 transition-opacity duration-150 data-hover:pointer-events-auto data-hover:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0 data-[orientation=horizontal]:h-1.5 data-[orientation=vertical]:w-1.5 data-[orientation=horizontal]:[&:not([data-overflow-x])]:hidden data-[orientation=vertical]:[&:not([data-overflow-y])]:hidden",
  thumb: "rounded-[inherit] bg-muted-foreground/40 data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
  corner: "bg-transparent",
  // fade (optional): a soft edge wherever the content runs on past the top or the bottom, so a
  // cut-off line reads as "more this way". It fades into the popup's background, or into
  // --scroll-fade where a parent sets one (a scroll area on a card: --scroll-fade: var(--color-card)).
  fadeTop: "pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-linear-to-b from-[var(--scroll-fade,var(--color-popover))] to-transparent opacity-0 transition-opacity duration-150 peer-[[data-overflow-y]:not([data-at-top])]:opacity-100",
  fadeBottom: "pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-linear-to-t from-[var(--scroll-fade,var(--color-popover))] to-transparent opacity-0 transition-opacity duration-150 peer-[[data-overflow-y]:not([data-at-bottom])]:opacity-100",
};

export const combinations = () => [];

export const snippets = (c) => `<!-- scroll area: give the root a height -->
<div data-midone="scroll-area" class="${c.root} h-72">
  <div data-midone-part="viewport" class="${c.viewport}">
    <div data-midone-part="content" class="${c.content}">Long content</div>
  </div>
  <!-- fading edges (optional): <div data-midone-part="fade" class="${c.fadeTop}"></div><div data-midone-part="fade" class="${c.fadeBottom}"></div> -->
  <div data-midone-part="scrollbar" data-orientation="vertical" class="${c.scrollbar}"><div data-midone-part="thumb" class="${c.thumb}"></div></div>
  <div data-midone-part="scrollbar" data-orientation="horizontal" class="${c.scrollbar}"><div data-midone-part="thumb" class="${c.thumb}"></div></div>
  <div data-midone-part="corner" class="${c.corner}"></div>
</div>`;
