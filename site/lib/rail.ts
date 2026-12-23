// The rail every page is laid on: the box the top bar and the sections' outlines share, so
// their dashed side lines meet in one line down the page, and the inset content keeps to
// inside them at every width.
export const RAIL = "relative mx-4 sm:mx-6 xl:mx-auto xl:max-w-[84rem]";
/** The room between a rail's side lines and what is in it, the same in every section. */
/** From lg up the content keeps 32 px from the rail's hairline (no margin on that side) and 32 px
 *  from the window's right edge (8 px margin plus 24), the same room the rail keeps on its side
 *  of the hairline. */
/** The box a page without the rail keeps to (the home page): every section in it and the
 *  footer under it share its two edges, at every width. */
export const PAGE = "mx-auto w-full max-w-[84rem] px-4 sm:px-6 lg:px-8";
/** Where a component or block runs live (its page, the home page's showcase): see-through on
 *  the frame like the cards around it, with a fine white edge. .paper gives what runs in it the
 *  theme's own light or dark; .paper-well turns bare words white on the blue, as GalleryCard does. */
export const STAGE = "paper paper-well text-foreground relative rounded-box border border-white/[0.16] bg-white/[0.05] shadow-box outline-none";
export const RAIL_INSET = "px-5 sm:px-8 lg:ps-8 lg:pe-6";
