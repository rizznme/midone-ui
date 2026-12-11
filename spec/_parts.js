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
  "flex w-full min-w-0 rounded-control border border-input bg-card px-3 shadow-control transition-shadow outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring aria-invalid:border-danger aria-invalid:ring-danger/20 disabled:cursor-not-allowed disabled:opacity-50";
export const fieldSize = { sm: "h-8 text-xs", md: "h-9 text-sm", lg: "h-10 text-base", xl: "h-12 text-lg" };

export const card = "rounded-box border border-border bg-card bg-linear-to-b from-transparent to-accent shadow-box";

export const popup = "rounded-box border border-border bg-popover text-foreground shadow-popup outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95";

export const item = "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50";

export const iconButton = "flex cursor-pointer items-center justify-center rounded-item text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring";

export const overlay = "fixed inset-0 z-70 bg-overlay backdrop-blur-xs data-[state=open]:animate-in data-[state=open]:fade-in-0";
