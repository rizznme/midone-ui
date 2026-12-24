// How each component behaves on a narrow screen and under a finger, read from its source (the
// classes in registry/react and the engines in registry/core): what fills its container, what
// scrolls, what wraps, what stays inside the screen. Shown as Responsive behavior on its page and
// in its Markdown. The popups below sit on zag.js positioning, which flips a popup to the other
// side or slides it along when the screen has no room where it was placed.

const POPUP = "Placed next to its trigger, and flips to the other side or slides along when the screen has no room there.";

export const RESPONSIVE: Record<string, string[]> = {
  accordion: ["Fills its container's width; headings wrap onto more lines rather than cut off.", "The whole heading row is the target, so it is easy to tap."],
  "activity-heatmap": ["The grid keeps its square size and scrolls sideways when the container is narrower, starting scrolled to the newest days.", "Tapping a day shows the same tag a mouse shows on hover."],
  alert: ["Fills its container; the title, text and actions wrap onto more lines on a narrow screen."],
  "animated-number": ["Sized by its text, on one line: give it room, or a smaller text size on phones."],
  avatar: ["A fixed size that does not change with the screen; a missing picture falls back to initials at the same size."],
  badge: ["Sized by its text and never wraps, so keep the label short."],
  box: ["Fills its container's width, with no breakpoints of its own: put boxes in your own grid to set the columns."],
  breadcrumb: ["The trail wraps onto a second line on a narrow screen instead of running off it."],
  button: ["Sized by its label, on one line. Add w-full for a full-width button on phones."],
  calendar: ["The month grid fills its container: on a phone each day gets narrower, event names are cut short and the rest go behind \"+ more\".", "The list view, one row per event, reads better on phones; the month and list switch is in the header.", "Dragging events uses the browser's drag and drop, which many phone browsers don't offer; tapping still opens an event."],
  carousel: ["Fills its container, and each slide takes the width of the container divided by slidesPerPage, so set fewer per page on phones.", "Slides move with the arrows and the dots, which stay the same size at any width."],
  chart: ["Draws at its container's width and redraws when that changes.", "The legend wraps onto more lines when it doesn't fit on one."],
  checkbox: ["The label wraps beside the box on a narrow screen; the label is part of the target, so it is easy to tap."],
  combobox: ["The field fills its container; the list is at least as wide as the field and scrolls inside when long.", POPUP],
  command: ["The palette fills the screen's width less a gutter on each side, up to 42rem, and sits a tenth of the way down.", "The results scroll inside it, so the field stays in view on a short screen."],
  "date-picker": ["The field fills its container.", POPUP, "A range is typed in two fields that size to what is in them, so both fit in a narrow field."],
  dialog: ["Fills the screen's width less 1rem on each side, up to 32rem.", "A long body scrolls inside the dialog, which stays within the screen's height (dvh, so a phone's browser bars are counted)."],
  "elastic-slider": ["The track fills its container; the icons and the header stay on one row at any width.", "Dragging with a finger keeps hold of the thumb even when the finger slides off the track, and the page does not scroll under it."],
  field: ["The label, control, hint and error stack, and the control fills the field's width, so it works at any width."],
  "file-icon": ["A fixed size in three steps (sm, md, lg) that does not change with the screen."],
  "floating-panel": ["Opens inside the screen and stays inside it when moved or resized, a small gap from each edge.", "Moved and resized with a finger as with a mouse; on a phone, a Sheet is often the better fit."],
  "hold-to-confirm": ["Sized by its label, like a Button.", "Held with a finger as with a mouse; sliding off it while holding does not cancel the hold."],
  illustration: ["Scales with the box you give it and keeps its proportions."],
  "image-compare": ["Fills its container, and the height follows the picture's proportions.", "Dragging the line with a finger keeps hold even off the picture, and the page does not scroll under it."],
  input: ["Input and Textarea fill their container's width; set a width on the container to make them narrower.", "Textarea grows with what is typed, where the browser can size a field to its content."],
  map: ["Fills its container's width at 20rem high by default; set the height with a class.", "Pans with one finger and zooms by pinching, with the zoom buttons as well."],
  menu: ["At least 12rem wide, wider for longer items.", POPUP],
  "native-select": ["Fills its container. On phones it opens the system's own picker, which is the best fit there."],
  pagination: ["The page buttons wrap onto a second row when the container is too narrow. Set siblingCount to 0 to show fewer pages on phones."],
  popover: [POPUP, "Its content is 18rem wide; keep it short enough for a phone screen."],
  progress: ["The bar fills its container's width; the ring keeps its own size."],
  "radio-group": ["Options in a row wrap onto more lines when they don't fit."],
  "range-histogram": ["The bars and the track fill their container's width.", "Dragging with a finger keeps hold of the thumb even off the track, and the page does not scroll under it."],
  "scroll-area": ["Fills its container and scrolls inside it; the bars appear while scrolling and on hover, and a fade shows there is more."],
  select: ["The trigger fills its container; the list is at least as wide as the trigger and scrolls inside when long.", POPUP],
  separator: ["Fills its container's width, or its height when vertical."],
  sheet: ["From the left or right it takes three quarters of the screen, up to 24rem, so the page stays in view beside it.", "From the top or bottom it takes the full width less a small gap: the usual choice for menus and filters on phones."],
  slider: ["The track fills its container's width.", "The thumbs are dragged with a finger as with a mouse."],
  switch: ["A fixed size; the label beside it is part of the target, so it is easy to tap."],
  table: ["Fills its container and scrolls sideways when the columns don't fit, so no column is squeezed or cut.", "Cells stay on one line, so a narrow screen scrolls rather than wraps."],
  tabs: ["The tab list is only as wide as its tabs and scrolls sideways, without a bar, when they don't fit."],
  timeline: ["One column at any width; long text wraps under its time."],
  toast: ["24rem wide, or the screen's width less 1rem each side on a phone, at the bottom end of the screen."],
  tooltip: [POPUP, "Phones have no hover: it shows when the trigger takes focus, so never put something people must read only in a tooltip."],
};
