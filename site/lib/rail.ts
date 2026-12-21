// The rail every page is laid on: the box the top bar and the sections' outlines share, so
// their dashed side lines meet in one line down the page, and the inset content keeps to
// inside them at every width.
export const RAIL = "relative mx-4 sm:mx-6 xl:mx-auto xl:max-w-[84rem]";
/** The room between a rail's side lines and what is in it, the same in every section. */
/** From lg up the content keeps 32 px from the rail's hairline (no margin on that side) and 32 px
 *  from the window's right edge (8 px margin plus 24), the same room the rail keeps on its side
 *  of the hairline. */
export const RAIL_INSET = "px-5 sm:px-8 lg:ps-8 lg:pe-6";
