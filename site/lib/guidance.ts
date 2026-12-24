// When to reach for each component and when not (pointing at the one to use instead), and the keys
// it answers to. The keys are the WAI-ARIA patterns the zag.js machines under the components follow;
// a component that is only clicked or read has none listed.

export type Guidance = { use: string[]; avoid: string[]; keys?: [string, string][] };

const ESC: [string, string] = ["Esc", "Closes it and puts focus back on the trigger"];
const LIST_KEYS: [string, string][] = [
  ["Enter, Space or ↓", "Opens the list"],
  ["↑ ↓", "Moves through the options"],
  ["Enter", "Picks the option"],
  ["A letter", "Jumps to the next option starting with it"],
  ESC,
];

export const GUIDANCE: Record<string, Guidance> = {
  chart: { use: ["A measure over time (line, area), compared across a few groups (bar), or a whole split into parts (doughnut)."], avoid: ["Exact figures people will read off: a Table.", "One number and its change: a stat with Animated Number."] },
  map: { use: ["Places: stores, deliveries, where customers are, with a card on each marker."], avoid: ["Regions colored by a value: a chart reads better.", "One address: show it as text with a link out."] },
  "file-icon": { use: ["Lists of files, attachments and uploads, so the kind reads at a glance."], avoid: ["An action: an icon Button."] },
  illustration: { use: ["Menus and products in a demo or before photos exist, drawn to match the rest of the look."], avoid: ["Real products with photos: Avatar or an image."] },
  "animated-number": { use: ["A total or count that changes while people watch (a cart, a live stat)."], avoid: ["Numbers in a table or a form field, where motion distracts."] },
  command: { use: ["Jumping to any page or action by typing, from anywhere (⌘K)."], avoid: ["Picking a value inside a form: Combobox or Select."], keys: [["⌘K or Ctrl K", "Opens the palette"], ["↑ ↓", "Moves through the results"], ["Enter", "Runs the one picked"], ESC] },
  "date-picker": { use: ["A date or a range typed or picked from a calendar: due dates, report periods."], avoid: ["A birth date years back: three Selects or a typed field are quicker.", "Times of day on their own."], keys: [["← → ↑ ↓", "Moves by a day or a week in the calendar"], ["Page Up, Page Down", "Moves by a month"], ["Home, End", "Goes to the start or end of the week"], ["Enter", "Picks the day"], ESC] },
  combobox: { use: ["Picking one from a long list people know a name in: countries, products, customers."], avoid: ["Under ten options: Select or Radio Group.", "Free text that isn't from a list: Input."], keys: [["Typing", "Narrows the list"], ["↑ ↓", "Moves through the matches"], ["Enter", "Picks the match"], ESC] },
  carousel: { use: ["A few pictures or cards of equal weight, one at a time: product photos, onboarding."], avoid: ["Anything people must see: most never move past the first slide."], keys: [["← →", "Shows the previous or next slide"]] },
  "elastic-slider": { use: ["A single setting people drag to taste, where the feel matters: volume, brightness, a zoom."], avoid: ["Dense settings forms: Slider is quieter.", "An exact number: Input with type=number.", "A range: Range Histogram or Slider with two thumbs."], keys: [["← → ↑ ↓", "Moves the value by a step"], ["Page Up, Page Down", "Moves it by a tenth"], ["Home, End", "Goes to the lowest or highest value"]] },
  "range-histogram": { use: ["Filtering by a range where seeing how the values spread helps: prices, sizes, durations."], avoid: ["No data to show under it: Slider with two thumbs.", "One value: Slider or Elastic Slider."], keys: [["← → ↑ ↓", "Moves the thumb that has focus by a step"], ["Page Up, Page Down", "Moves it by a tenth"], ["Home, End", "Moves it as far as it can go"]] },
  "image-compare": { use: ["Showing what changed between two pictures of the same thing: a redesign, a photo edit, a room before and after."], avoid: ["Two different things side by side: put them next to each other.", "More than two versions: a Carousel."], keys: [["← → ↑ ↓", "Moves the line by 1%"], ["Page Up, Page Down", "Moves it by 10%"], ["Home, End", "Moves it to an edge"]] },
  "activity-heatmap": { use: ["How busy each day was over months, where the rhythm matters: orders, logins, commits."], avoid: ["Exact numbers people compare: a Table.", "A trend over time: Chart."], keys: [["↑ ↓", "Moves a day"], ["← →", "Moves a week"], ["Home, End", "Goes to the first or last day"]] },
  calendar: { use: ["Things that happen on days, seen a month at a time: bookings, shifts, launches, deliveries."], avoid: ["Picking one date in a form: Date Picker.", "Times within a day matter more than the day: a list grouped by hour.", "How busy each day was: Activity Heatmap."], keys: [["← → ↑ ↓", "Moves a day or a week"], ["Home, End", "Goes to the start or end of the week"], ["Page Up, Page Down", "Moves a month"], ["Enter", "Picks the day and opens its events"], ["Esc", "Closes the day's events"]] },
  "hold-to-confirm": { use: ["An action that can't be undone, right where it is: delete a project, revoke a key."], avoid: ["Actions that can be undone: a Button and a Toast with Undo.", "When people need to read what will happen first: Dialog."], keys: [["Space or Enter, held", "Fills it; let go early to stop"]] },
  slider: { use: ["A setting people drag to taste (volume, opacity), or a range over a scale (price from and to)."], avoid: ["An exact number: Input with type=number.", "A few named levels: Radio Group."], keys: [["← → ↑ ↓", "Moves the thumb by a step"], ["Page Up, Page Down", "Moves it by a larger step"], ["Home, End", "Goes to the lowest or highest value"]] },
  pagination: { use: ["Long lists people move through in pages, with a page they can come back to."], avoid: ["Feeds read top to bottom: load more as they scroll."] },
  "scroll-area": { use: ["A list or panel of a set height inside the page, with bars that match the look."], avoid: ["The page itself: let the browser scroll it."] },
  toast: { use: ["Saying something worked, or failed, after an action, without stopping the work."], avoid: ["Something people must answer: Dialog.", "Errors in a form: Field's error, next to the field."] },
  accordion: { use: ["Questions and answers, settings by group: sections people open one or a few at a time."], avoid: ["Content everyone needs: show it.", "Switching between views of one thing: Tabs."], keys: [["Enter or Space", "Opens or closes the section"], ["↑ ↓", "Moves between the headings"], ["Home, End", "Goes to the first or last heading"]] },
  popover: { use: ["A little more than a tooltip holds, or a few controls: share links, a quick filter."], avoid: ["A form with several steps or a decision: Dialog.", "A list of actions: Menu."], keys: [["Enter or Space", "Opens it from the trigger"], ESC] },
  tooltip: { use: ["Naming an icon button, or one short line of help."], avoid: ["Anything people must read or click: it disappears, and phones have no hover."], keys: [["Tab", "Shows it when the trigger takes focus"], ["Esc", "Hides it"]] },
  sheet: { use: ["Filters, details of a row and menus on phones: a panel from the edge, the page still in view."], avoid: ["A short question that needs an answer: Dialog."], keys: [ESC, ["Tab", "Stays inside the sheet while it is open"]] },
  field: { use: ["Every form control: the label, a hint, and the error in one place."], avoid: [] },
  "native-select": { use: ["Short lists in forms, and on phones, where the system's own picker is best."], avoid: ["Options with icons or descriptions: Select.", "Long lists to search: Combobox."] },
  progress: { use: ["How far along something is: an upload, a setup, a quota (bar or ring)."], avoid: ["Waiting without a known end: a spinner.", "A score people set: Slider."] },
  table: { use: ["Rows of records people compare and act on: orders, invoices, users."], avoid: ["A few facts about one thing: a list of label and value.", "Cards people browse by picture."] },
  badge: { use: ["A status or a count beside a name: Paid, Draft, 3 new."], avoid: ["Something to click: Button.", "A message: Alert."] },
  alert: { use: ["A message about the page or a section: a warning, what changed, an error loading."], avoid: ["Confirming an action just taken: Toast.", "A field's error: Field."] },
  "floating-panel": { use: ["A tool window people keep beside their work and move around: notes, a preview, a chat."], avoid: ["A task that should block the page: Dialog."] },
  timeline: { use: ["What happened to one thing, newest first: an order's history, an activity log."], avoid: ["Steps still to do: a checklist or progress."] },
  box: { use: ["Grouping a section of a page: a card with a title and what belongs to it."], avoid: ["Nesting boxes in boxes: use a Separator or spacing inside."] },
  separator: { use: ["Dividing groups in a list, a menu or a card."], avoid: ["Space alone does the job: leave the line out."] },
  breadcrumb: { use: ["Where a page sits in a deep structure, with the way back up."], avoid: ["Flat sites two levels deep: the menu says it."] },
  avatar: { use: ["People and accounts: in lists, comments, the account menu."], avoid: ["Product pictures: an image."] },
  button: { use: ["Every action: primary for the main one on a screen, the others quieter."], avoid: ["Going to another page: a link.", "On and off: Switch."] },
  input: { use: ["Short free text: names, emails, numbers, search."], avoid: ["Picking from known values: Select or Combobox.", "Several lines: Textarea."] },
  textarea: { use: ["Several lines of text: notes, messages, descriptions."], avoid: ["One line: Input."] },
  switch: { use: ["A setting that takes effect at once: notifications on, holiday mode."], avoid: ["A choice saved with a form: Checkbox."], keys: [["Space", "Turns it on or off"]] },
  checkbox: { use: ["Agreeing to something, or picking several of a few options in a form."], avoid: ["One of several: Radio Group.", "A setting that applies at once: Switch."], keys: [["Space", "Checks or unchecks it"]] },
  "radio-group": { use: ["One of a few options (up to about five), all in view: a plan, a delivery speed."], avoid: ["Longer lists: Select.", "Several at once: Checkbox."], keys: [["↑ ↓ or ← →", "Moves to and picks the next option"], ["Tab", "Leaves the group"]] },
  tabs: { use: ["Views of one thing people switch between: Overview, Orders, Settings."], avoid: ["Steps in order: a stepper.", "Sections people open several of: Accordion."], keys: [["← →", "Moves to the next tab and shows it"], ["Home, End", "Goes to the first or last tab"]] },
  dialog: { use: ["A decision or a short form that must be done before going on: confirm a delete, rename."], avoid: ["Long forms: a page.", "Details beside a list: Sheet."], keys: [ESC, ["Tab", "Stays inside the dialog while it is open"]] },
  menu: { use: ["A list of actions on something: edit, duplicate, delete, with shortcuts."], avoid: ["Picking a value: Select.", "Getting around the site: navigation links."], keys: LIST_KEYS.map(([k, d]) => [k, d.replace("the options", "the items").replace("Picks the option", "Runs the item").replace("next option", "next item").replace("Opens the list", "Opens the menu")]) },
  select: { use: ["Picking one of a known set in a form: a status, a category, a size."], avoid: ["Fewer than five options people should see at once: Radio Group.", "Lists to search by typing: Combobox."], keys: LIST_KEYS },
};
