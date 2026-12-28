// Toast: short notices that stack in a corner and leave on their own. A small dot before the
// title takes the color of the kind (success, error, warning, info, loading); a bar down the
// side read loud for a notice. The edge is the stronger input line, so the toast stands off
// the page under it. A toast can carry a picture (an app's icon, a person) in place of the dot,
// and one action under its text.
import { iconButton } from "./_parts.js";

export const name = "toast";

export const classes = {
  group: "z-80",
  root: "relative flex w-sm max-w-[calc(100vw-2rem)] flex-col gap-1 rounded-box border border-input bg-popover text-foreground py-4 ps-10 pe-5 shadow-popup [translate:var(--x)_var(--y)] [scale:var(--scale)] [z-index:var(--z-index)] [height:var(--height)] [opacity:var(--opacity)] [will-change:translate,opacity,scale] [transition:translate_400ms,scale_400ms,opacity_400ms,height_400ms,box-shadow_200ms] [transition-timing-function:cubic-bezier(0.21,1.02,0.73,1)] data-[state=closed]:[transition:translate_400ms,scale_400ms,opacity_200ms] before:absolute before:start-5 before:top-[1.375rem] before:size-2 before:rounded-full before:bg-input data-[type=success]:before:bg-success data-[type=error]:before:bg-danger data-[type=warning]:before:bg-warning data-[type=info]:before:bg-primary data-[type=loading]:before:bg-pending data-image:ps-16 data-image:before:hidden",
  image: "absolute start-4 top-4 size-9 rounded-item object-cover",
  title: "pe-6 font-medium",
  description: "text-muted-foreground",
  action: "mt-2 flex h-7 cursor-pointer items-center self-start rounded-control border border-input bg-card px-3 text-xs font-medium shadow-control outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring",
  close: `absolute end-3 top-3 size-6 ${iconButton} [&>svg]:size-3.5`,
};

export const combinations = () => [];

export const snippets = () => `<!-- toast: one empty element where the toasts appear; then, from your script,
     toaster.create({ title: "Saved", description: "Your store is updated.", type: "success" }) -->
<div data-midone="toaster"></div>`;
