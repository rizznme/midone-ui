// Timeline: what happened, newest first. Each event is a dot in its color (what kind of
// event it was) with a soft halo, then its title, a line of detail and when. A thin line
// joins each dot to the next one only, so the list ends where its last event does.
export const name = "timeline";

export const classes = {
  list: "grid",
  // group: the last event drops its line and its bottom room.
  item: "group grid grid-cols-[0.75rem_minmax(0,1fr)] gap-x-4",
  marker: "flex flex-col items-center",
  dot: "mt-1.5 size-2.5 shrink-0 rounded-full ring-4",
  variant: {
    primary: "bg-primary ring-primary/15",
    secondary: "bg-secondary ring-secondary/15",
    success: "bg-success ring-success/15",
    danger: "bg-danger ring-danger/15",
    pending: "bg-pending ring-pending/15",
    warning: "bg-warning ring-warning/15",
  },
  line: "mt-2 w-px flex-1 bg-border group-last:hidden",
  body: "grid gap-0.5 pb-5 group-last:pb-0",
  title: "font-medium text-foreground",
  description: "text-[13px] text-muted-foreground",
  // What an item carries under its text: files, pictures, a quote.
  extra: "py-2 empty:hidden",
  time: "text-xs text-muted-foreground",
};

export const combinations = (c) => Object.values(c.variant).map((v) => [c.dot, v]);

const event = (c, variant, title, description, time) => `  <li class="${c.item}">
    <span class="${c.marker}" aria-hidden="true"><span class="${c.dot} ${c.variant[variant]}"></span><span class="${c.line}"></span></span>
    <div class="${c.body}">
      <div class="${c.title}">${title}</div>
      <div class="${c.description}">${description}</div>
      <div class="${c.time}">${time}</div>
    </div>
  </li>`;

export const snippets = (c) => `<!-- timeline: one <li> per event, newest first; the dot's color says what kind of event -->
<ol data-midone="timeline" class="${c.list}">
${event(c, "danger", "Payment failed", "Card declined, retrying in 3 days", "Dec 3, 2026")}
${event(c, "success", "Invoice paid", "$214.92", "Nov 3, 2026")}
${event(c, "primary", "Subscription started", "Growth plan", "May 3, 2025")}
</ol>`;
