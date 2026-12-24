// Pieces many components share, so the same thing always looks the same: one field,
// one card, one popup, one list item. Not a component (sync skips files starting with _).
//
// The rules they follow, which new components follow too:
//   corners   rounded-item inside popups, rounded-control for buttons and fields,
//             rounded-box for cards and popups; rounded-full for pills and dots.
//   neutrals  border-border for lines, border-input for the edges of what you fill in or
//             click, bg-accent on hover or the highlighted item, bg-muted for tracks,
//             text-muted-foreground for quieter text and icons.
//   state     what is on, checked or picked is primary. Disabled is opacity-50.
//   focus     ring-3 ring-ring, on keyboard focus only.
//   shadows   shadow-control, shadow-box, shadow-popup.

export const focus = "outline-none focus-visible:ring-3 focus-visible:ring-ring";

export const field =
  "flex w-full min-w-0 rounded-control border border-input bg-card px-3 shadow-control transition-[box-shadow,border-color] duration-150 ease-out outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring aria-invalid:border-danger aria-invalid:ring-danger/20 disabled:cursor-not-allowed disabled:opacity-50";
export const fieldSize = { sm: "h-8 text-xs", md: "h-9 text-sm", lg: "h-10 text-base", xl: "h-12 text-lg" };

export const card = "rounded-box border border-border bg-card bg-linear-to-b from-transparent to-accent shadow-box";

// A popup grows out of what opened it (Zag's --transform-origin) and shrinks back into it, a
// little faster going than coming. CSS alone: @starting-style for the way in, and the closing
// state with transition-discrete holding it on screen until it has faded, though Zag hides it at once.
export const popupLook = "rounded-box border border-border bg-popover text-foreground shadow-popup outline-none";
export const popupMotion = "origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0";
export const popup = `${popupLook} ${popupMotion} duration-150 data-[state=closed]:duration-100`;

export const item = "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50";

export const iconButton = "flex cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring";

export const overlay = "fixed inset-0 z-70 bg-overlay backdrop-blur-xs transition-[opacity,display] duration-200 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-150";

// What holds a popup that closes with it (a dialog's positioner): kept on screen while it fades.
export const holder = "transition-[display] transition-discrete";
