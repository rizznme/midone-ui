// Assistant picker: a small chip for which of the café's assistants you are talking to. It opens
// the list of assistants, each with what it does; the one you pick takes the chip.
//
// A block: Midone UI components and tokens put together as a piece of a screen. It lives next
// to the components it uses (blocks/ in the components' folder). The assistants are demo data.
import { useEffect, useRef, useState } from "react";
import { cn } from "../cn";

// Lucide icons (ISC), as their path data, so the block needs no icon package.
const ICONS = {
  chevron: ["m6 9 6 6 6-6"],
  check: ["M20 6 9 17l-5-5"],
};
const Icon = ({ name, className }: { name: keyof typeof ICONS; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    {ICONS[name].map((d) => <path key={d} d={d} />)}
  </svg>
);

const ASSISTANTS = [
  { id: "ordering", name: "Ordering agent", text: "Stock, suppliers and purchase orders", letter: "O", tone: "bg-primary text-primary-foreground" },
  { id: "support", name: "Support agent", text: "Reviews, refunds and customer chats", letter: "S", tone: "bg-success text-success-foreground" },
  { id: "finance", name: "Finance agent", text: "Tills, invoices and the month's numbers", letter: "F", tone: "bg-pending text-pending-foreground" },
  { id: "writer", name: "Writer agent", text: "Menu posts, emails and signs", letter: "W", tone: "bg-danger text-danger-foreground" },
];

export function AssistantPicker({ className }: { className?: string }) {
  const [picked, setPicked] = useState("ordering");
  const [open, setOpen] = useState(true); // open at first, to show the list
  const root = useRef<HTMLDivElement>(null);

  // The list closes on a click outside it or on Escape.
  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => !root.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => (document.removeEventListener("pointerdown", away), document.removeEventListener("keydown", esc));
  }, [open]);

  const a = ASSISTANTS.find((x) => x.id === picked)!;
  return (
    <div ref={root} className={cn("relative flex min-h-72 w-full min-w-0 max-w-xs flex-col items-center", className)}>
      <button type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-8 cursor-pointer items-center gap-2 rounded-full border border-border bg-card ps-1 pe-2.5 text-xs font-medium text-foreground shadow-control outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring">
        <span className={cn("flex size-6 items-center justify-center rounded-full text-[0.625rem] font-semibold", a.tone)}>{a.letter}</span>
        {a.name}
        <Icon name="chevron" className={cn("size-3.5 text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div role="listbox" aria-label="Assistant" className="absolute top-8 z-10 mt-2 w-72 max-w-full rounded-box border border-border bg-popover p-1.5 shadow-popup">
          {ASSISTANTS.map((x) => (
            <button key={x.id} type="button" role="option" aria-selected={x.id === picked} onClick={() => (setPicked(x.id), setOpen(false))} className="flex w-full cursor-pointer items-center gap-3 rounded-item px-2.5 py-2 text-start outline-none hover:bg-accent focus-visible:bg-accent">
              <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold", x.tone)}>{x.letter}</span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block text-sm font-medium text-foreground">{x.name}</span>
                <span className="mt-0.5 block truncate text-xs text-muted-foreground">{x.text}</span>
              </span>
              <Icon name="check" className={cn("size-3.5 shrink-0 text-primary", x.id !== picked && "invisible")} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default AssistantPicker;
