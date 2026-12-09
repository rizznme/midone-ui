import * as zag from "@zag-js/dialog";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { cn } from "./cn";
import { commandGroups, commandMatches, commandStep, type CommandItem } from "./command-core";

// @midone-classes command (written by npm run sync from spec/command.js: change them there)
const classes = {
  trigger: "flex h-9 cursor-pointer items-center gap-2.5 rounded-full border border-border bg-card px-3.5 text-sm text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
  layer: "contents",
  backdrop: "fixed inset-0 z-70 bg-overlay backdrop-blur-xs data-[state=open]:animate-in data-[state=open]:fade-in-0",
  positioner: "fixed inset-0 z-70 flex items-start justify-center px-4 pt-[12vh]",
  content: "w-full max-w-lg overflow-hidden rounded-box border border-border bg-popover shadow-popup outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
  title: "sr-only",
  search: "flex items-center gap-2.5 border-b border-border px-4 text-muted-foreground [&>svg]:size-4 [&>svg]:shrink-0",
  input: "h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground",
  list: "max-h-80 scroll-py-1.5 overflow-y-auto p-1.5",
  groupLabel: "px-2.5 pt-2 pb-1 text-xs font-medium text-muted-foreground",
  item: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
  hint: "ms-auto truncate ps-4 text-xs text-muted-foreground",
  empty: "px-2.5 py-8 text-center text-muted-foreground",
} as const;
// @end

export type { CommandItem };
export type CommandProps = {
  items: CommandItem[];
  onSelect?: (value: string) => void;
  placeholder?: string;
  /** Read out to screen readers as the palette's name. */
  title?: string;
  /** Shown when nothing matches. */
  empty?: string;
  /** The letter that opens it with ⌘ or Ctrl; false for none. */
  shortcut?: string | false;
  /** The palette goes to the end of <body> (true), or stays where it is written. */
  portal?: boolean;
  className?: string;
};

/** <Command items={[{ value: "/orders", label: "Orders", group: "Pages", hint: "/orders" }]} onSelect={(to) => router.push(to)} /> */
export function Command({ items, onSelect, placeholder = "Search...", title = "Search", empty = "Nothing found.", shortcut = "k", portal = true, className }: CommandProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const id = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const groups = commandGroups(items);
  const order = groups.flatMap((g) => g.items.map((x) => x.index));
  const usableFor = (q: string) => (i: number) => commandMatches(items[i], q) && !items[i].disabled;
  const optionId = (i: number) => `${id}-option-${i}`;

  const service = useMachine(zag.machine, {
    id,
    initialFocusEl: () => input.current,
    onOpenChange: ({ open }) => {
      if (!open) return;
      setQuery("");
      setActive(commandStep(order, usableFor(""), -1, 1));
    },
  });
  const api = zag.connect(service, normalizeProps);

  const search = (q: string) => {
    setQuery(q);
    setActive(commandStep(order, usableFor(q), -1, 1));
  };
  const pick = (i: number) => {
    if (i < 0 || items[i].disabled) return;
    onSelect?.(items[i].value);
    api.setOpen(false);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setActive(commandStep(order, usableFor(query), active, event.key === "ArrowDown" ? 1 : -1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      pick(active);
    }
  };
  useEffect(() => {
    document.getElementById(optionId(active))?.scrollIntoView({ block: "nearest" });
  }, [active]);
  useEffect(() => {
    if (!shortcut) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key.toLowerCase() !== shortcut || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      service.send({ type: "OPEN" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shortcut]);

  const nothing = !items.some((it) => commandMatches(it, query));
  return (
    <>
      <button {...api.getTriggerProps()} aria-label={title} className={cn(classes.trigger, className)}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
        {shortcut && <span>⌘{shortcut.toUpperCase()}</span>}
      </button>
      {(() => {
        const layer = (
      <div className={classes.layer}>
      <div {...api.getBackdropProps()} className={classes.backdrop} />
      <div {...api.getPositionerProps()} className={classes.positioner}>
        <div {...api.getContentProps()} data-midone="command" className={classes.content}>
          <h2 {...api.getTitleProps()} className={classes.title}>{title}</h2>
          <div className={classes.search}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
            <input
              ref={input}
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-autocomplete="list"
              aria-controls={`${id}-list`}
              aria-activedescendant={active >= 0 ? optionId(active) : undefined}
              autoComplete="off"
              spellCheck={false}
              placeholder={placeholder}
              value={query}
              onChange={(e) => search(e.target.value)}
              onKeyDown={onKeyDown}
              className={classes.input}
            />
          </div>
          <div role="listbox" id={`${id}-list`} aria-label={title} className={classes.list}>
            {groups.map((g, gi) => (
              <div key={gi} role="group" hidden={!g.items.some((x) => commandMatches(x.item, query))}>
                {g.label && <div className={classes.groupLabel}>{g.label}</div>}
                {g.items.map(({ item, index }) => (
                  <div
                    key={index}
                    id={optionId(index)}
                    role="option"
                    aria-selected={String(index === active) as "true" | "false"}
                    aria-disabled={item.disabled || undefined}
                    data-highlighted={index === active ? "" : undefined}
                    data-disabled={item.disabled ? "" : undefined}
                    hidden={!commandMatches(item, query)}
                    tabIndex={-1}
                    className={classes.item}
                    onPointerMove={() => !item.disabled && index !== active && setActive(index)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => pick(index)}
                  >
                    {item.label}
                    {item.hint && <span className={classes.hint}>{item.hint}</span>}
                  </div>
                ))}
              </div>
            ))}
            <div hidden={!nothing} className={classes.empty}>{empty}</div>
          </div>
        </div>
      </div>
      </div>
        );
        return portal ? (mounted ? createPortal(layer, document.body) : null) : layer;
      })()}
    </>
  );
}
