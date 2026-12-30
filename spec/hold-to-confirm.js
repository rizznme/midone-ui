// Hold to Confirm: a button that only acts once it has been held down until it fills, for things that
// can't be undone (registry/core/hold-to-confirm.ts fills, drains and confirms it).
export const name = "hold-to-confirm";

export const classes = {
  root: "relative inline-flex h-10 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-control border border-danger/40 bg-card px-4 text-sm font-medium text-danger shadow-control outline-none select-none transition-[scale] duration-150 ease-out focus-visible:ring-3 focus-visible:ring-ring active:scale-[0.97] data-done:border-success/40 data-done:text-success data-disabled:pointer-events-none data-disabled:opacity-50",
  // The fill grows from the left while it is held, and drains back when it is let go early.
  fill: "pointer-events-none absolute inset-0 origin-left rtl:origin-right bg-danger/15 data-done:bg-success/15",
  label: "relative flex items-center gap-2",
  icon: "size-4 shrink-0",
};

export const snippets = (c) => `<!-- hold-to-confirm: data-label, data-done-label, data-duration (ms), then initHoldToConfirm(el, { onConfirm }). -->
<button type="button" data-midone="hold-to-confirm" data-label="Hold to delete" data-done-label="Deleted" class="${c.root}"></button>`;
