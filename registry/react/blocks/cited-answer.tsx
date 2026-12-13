// Cited answer: the assistant's answer with where it came from. Under it a row of the sources'
// badges and their count; the count opens the list of sources, each with where it lives.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The answer is demo data.
import { useState } from "react";
import { Box } from "../box";
import { cn } from "../cn";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  sparkles: ["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"],
  chevron: ["m6 9 6 6 6-6"],
};
const Icon = ({ name, className }: { name: keyof typeof ICONS; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    {ICONS[name].map((d) => <path key={d} d={d} />)}
  </svg>
);

const CARD = "flex w-full min-w-0 max-w-md flex-col gap-3 p-4";
const ANSWER = "For oat milk under $3 a litre, Susu Segar is the better pick. Kopi Pagi is a little cheaper, but Susu Segar delivers twice a week, which suits the Dago café.";
const SOURCES = [
  { letter: "S", tone: "bg-success text-success-foreground", title: "Susu Segar price list", where: "sususegar.id" },
  { letter: "K", tone: "bg-pending text-pending-foreground", title: "Kopi Pagi December prices", where: "kopipagi.id" },
  { letter: "G", tone: "bg-primary text-primary-foreground", title: "Supplier notes", where: "Google Sheets" },
  { letter: "I", tone: "bg-muted-foreground text-background", title: "Invoice #1182, Susu Segar", where: "Finance" },
  { letter: "W", tone: "bg-success text-success-foreground", title: "Chat with Ani at Susu Segar", where: "WhatsApp" },
];

export function CitedAnswer({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Box className={cn(CARD, className)}>
      <p className="flex items-center gap-2 text-xs text-muted-foreground"><Icon name="sparkles" className="size-3.5 text-primary" />Café assistant · Suppliers</p>
      <p className="text-sm leading-relaxed text-foreground">{ANSWER}</p>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex w-fit cursor-pointer items-center gap-2.5 rounded-full py-1 ps-1 pe-2.5 text-xs text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring">
        <span className="flex">
          {SOURCES.slice(0, 3).map((s) => (
            <span key={s.title} className={cn("-ms-1.5 flex size-5 items-center justify-center rounded-full text-[0.625rem] font-semibold ring-2 ring-card first:ms-0", s.tone)}>{s.letter}</span>
          ))}
        </span>
        {SOURCES.length} sources
        <Icon name="chevron" className={cn("size-3.5 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <ol className="flex flex-col rounded-control border border-border">
          {SOURCES.map((s, i) => (
            <li key={s.title} className="flex items-center gap-3 border-b border-border px-3 py-2 last:border-0">
              <span className="w-3 shrink-0 text-xs text-muted-foreground tabular-nums">{i + 1}</span>
              <span className={cn("flex size-5 shrink-0 items-center justify-center rounded-full text-[0.625rem] font-semibold", s.tone)}>{s.letter}</span>
              <span className="min-w-0 flex-1 truncate text-sm text-foreground">{s.title}</span>
              <span className="shrink-0 text-xs text-muted-foreground">{s.where}</span>
            </li>
          ))}
        </ol>
      )}
    </Box>
  );
}

export default CitedAnswer;
