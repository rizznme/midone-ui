// Floating panel: a small window over the page that the person moves by its header and
// resizes from any edge or corner, for something they keep beside their work (a chat, notes,
// a preview). It opens beside its trigger, can be folded down to its header or blown up to
// the screen, and comes back where it was left.
import { popup } from "./_parts.js";

export const name = "floating-panel";

const control = "flex size-7 cursor-pointer items-center justify-center rounded-item text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4";

export const classes = {
  // Over the page and the dialogs' backdrop level below it (z-70), so a confirm opened from
  // inside the panel still covers it.
  positioner: "z-60",
  // Built like Midone's card: a faintly tinted shell with the header on it, the content on a
  // panel inside. The header needs no rule under it; the panel's own edge separates them.
  // Minimized, zag sizes it to its header; content-box keeps the border out of that height.
  content: `relative flex flex-col overflow-hidden ${popup} bg-linear-to-b from-accent to-accent data-maximized:rounded-none data-minimized:box-content`,
  // The header is the handle: grabbing it moves the panel, double-clicking it fills the screen.
  drag: "shrink-0",
  // The shell's padding is the header's own, so a minimized panel (sized to the header) keeps it.
  header: "flex items-center gap-2.5 py-2.5 ps-4 pe-2",
  heading: "grid min-w-0 flex-1 leading-tight",
  title: "truncate text-sm font-medium",
  description: "truncate text-xs text-muted-foreground",
  control: "flex shrink-0 items-center gap-0.5",
  stage: control,
  close: control,
  // The panel's corners a step less round than the shell's, so the two curves run parallel.
  body: "mx-1.5 mb-1.5 flex min-h-0 flex-1 flex-col overflow-auto rounded-[calc(var(--radius-box)-0.375rem)] border border-border bg-card",
  // Invisible grips along each edge and corner. zag places them; how thick they are is ours:
  // an 8px strip along each edge, a 16px square on each corner (over the strips).
  resize: "z-10 data-[axis=n]:h-2 data-[axis=s]:h-2 data-[axis=e]:w-2 data-[axis=w]:w-2 data-[axis=ne]:z-20 data-[axis=ne]:size-4 data-[axis=nw]:z-20 data-[axis=nw]:size-4 data-[axis=se]:z-20 data-[axis=se]:size-4 data-[axis=sw]:z-20 data-[axis=sw]:size-4",
};

export const combinations = () => [];

const ICON = (d) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const MINUS = ICON('<path d="M5 12h14"/>');
const MAX = ICON('<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>');
const RESTORE = ICON('<path d="M4 14h6v6"/><path d="M20 10h-6V4"/><path d="M14 10l7-7"/><path d="M3 21l7-7"/>');
const X = ICON('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>');
const AXES = ["n", "e", "s", "w", "ne", "se", "sw", "nw"];

export const snippets = (c) => `<!-- floating panel: data-width and data-height set its first size; it opens beside its trigger -->
<div data-midone="floating-panel" data-width="384" data-height="480">
  <button data-midone-part="trigger" type="button">Open notes</button>
  <div data-midone-part="positioner" class="${c.positioner}">
    <div data-midone-part="content" class="${c.content}">
      <div data-midone-part="drag" class="${c.drag}">
        <div data-midone-part="header" class="${c.header}">
          <div class="${c.heading}">
            <h2 data-midone-part="title" class="${c.title}">Notes</h2>
            <p class="${c.description}">Kept beside your work</p>
          </div>
          <div data-midone-part="control" class="${c.control}">
            <button data-midone-part="stage" data-stage="minimized" class="${c.stage}">${MINUS}</button>
            <button data-midone-part="stage" data-stage="maximized" class="${c.stage}">${MAX}</button>
            <button data-midone-part="stage" data-stage="default" class="${c.stage}">${RESTORE}</button>
            <button data-midone-part="close" class="${c.close}">${X}</button>
          </div>
        </div>
      </div>
      <div data-midone-part="body" class="${c.body}">
        <p>Anything you keep beside your work.</p>
      </div>
${AXES.map((a) => `      <div data-midone-part="resize" data-axis="${a}" class="${c.resize}"></div>`).join("\n")}
    </div>
  </div>
</div>`;
