// Dialog: a dimmed backdrop and a centered card with a round close button on its corner.
export const name = "dialog";

export const classes = {
  backdrop: "fixed inset-0 z-70 bg-black/60 backdrop-blur-xs data-[state=open]:animate-in data-[state=open]:fade-in-0",
  positioner: "fixed inset-0 z-70 flex items-center justify-center p-4",
  content: "relative w-full max-w-lg rounded-2xl border border-foreground/10 bg-background px-6 pt-6 pb-7 shadow-xl outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
  title: "pe-6 text-base font-medium",
  description: "mt-1.5 opacity-80",
  body: "mt-5",
  close: "absolute -top-2 -end-2 flex size-8 cursor-pointer items-center justify-center rounded-full border border-foreground/10 bg-background shadow-md outline-none hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-foreground/15 [&>svg]:size-4",
};

export const combinations = () => [];

const X = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';

export const snippets = (c) => `<!-- dialog: anything with data-midone-close inside it closes it -->
<div data-midone="dialog">
  <button data-midone-part="trigger" type="button">Delete file</button>
  <div data-midone-part="backdrop" class="${c.backdrop}"></div>
  <div data-midone-part="positioner" class="${c.positioner}">
    <div data-midone-part="content" class="${c.content}">
      <h2 data-midone-part="title" class="${c.title}">Delete this file?</h2>
      <p data-midone-part="description" class="${c.description}">It goes for good, with its history.</p>
      <div class="${c.body}">
        <button type="button" data-midone-close>Cancel</button>
        <button type="button" data-midone-close>Delete</button>
      </div>
      <button data-midone-part="close" class="${c.close}">${X}</button>
    </div>
  </div>
</div>`;
