import * as zag from "@zag-js/dialog";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useSyncExternalStore, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "./cn";
import { commandGroups, commandStep, commandView, type CommandItem } from "./command-core";

import { useDir } from "./dir";
// @midone-classes command (written by npm run sync from spec/command.js: change them there)
const classes = {
  trigger: "relative flex h-9 cursor-pointer items-center gap-2.5 rounded-full border border-border bg-card px-3.5 text-sm text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring [&>svg]:size-4",
  triggerLabel: "me-auto",
  layer: "contents",
  backdrop: "fixed inset-0 z-70 bg-overlay backdrop-blur-xs transition-[opacity,display] duration-200 ease-out transition-discrete starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:duration-150",
  positioner: "fixed inset-0 z-70 flex items-start justify-center px-4 pt-[10vh] transition-[display] transition-discrete duration-150",
  content: "w-full max-w-2xl overflow-hidden rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  title: "sr-only",
  search: "flex items-center gap-3 px-5 text-muted-foreground [&>svg]:size-[1.125rem] [&>svg]:shrink-0",
  input: "h-14 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground",
  close: "flex h-6 shrink-0 cursor-pointer items-center rounded-md border border-border px-1.5 text-xs text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring",
  filters: "flex flex-wrap gap-2 border-t border-dashed border-border px-5 py-3.5",
  filter: "flex h-8 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-3.5 text-sm text-muted-foreground shadow-control transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring data-selected:border-primary/30 data-selected:bg-primary/8 data-selected:text-primary [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:stroke-[1.5]",
  list: "max-h-[min(60vh,34rem)] scroll-py-2 overflow-y-auto border-t border-dashed border-border",
  group: "border-dashed border-border px-3 py-3 [[role=group]:not([hidden])~&]:border-t",
  groupHead: "flex items-center justify-between gap-3 px-2.5 pb-2",
  groupLabel: "text-xs tracking-wider text-muted-foreground uppercase",
  seeAll: "cursor-pointer text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:underline",
  item: "flex cursor-pointer items-center gap-3 rounded-item px-2.5 py-2 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
  media: "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-control border border-border bg-muted text-muted-foreground [&>img]:size-full [&>img]:object-cover [&>svg]:size-4 [&>svg]:stroke-[1.5]",
  text: "flex min-w-0 flex-1 items-baseline gap-2",
  label: "shrink-0 text-sm text-foreground",
  description: "truncate text-sm text-muted-foreground",
  hint: "ms-auto shrink-0 ps-4 text-xs text-muted-foreground",
  empty: "px-2.5 py-10 text-center text-muted-foreground",
} as const;
// @end

const noop = () => () => {};

export type { CommandItem };
/** An item, with an icon (any element, like a Lucide one) when it has no picture. */
export type CommandEntry = CommandItem & { icon?: ReactNode };
export type CommandProps = {
  items: CommandEntry[];
  onSelect?: (value: string) => void;
  placeholder?: string;
  /** Read out to screen readers as the palette's name. */
  title?: string;
  /** Shown when nothing matches. */
  empty?: string;
  /** The letter that opens it with ⌘ or Ctrl; false for none. */
  shortcut?: string | false;
  /** Words in the pill, between the icon and the shortcut. */
  label?: string;
  /** A chip per group above the list, to search in that group only. */
  filters?: boolean;
  /** An icon for a group's chip, by the group's name. */
  groupIcons?: Record<string, ReactNode>;
  /** How many items each group shows before its "See all" (0 for all of them). */
  limit?: number;
  /** The "See all" link's words. */
  seeAll?: string;
  /** The palette goes to the end of <body> (true), or stays where it is written. */
  portal?: boolean;
  className?: string;
};

/** <Command items={[{ value: "/orders", label: "Orders", group: "Pages", description: "Every order today", icon: <ReceiptText /> }]} filters limit={3} onSelect={(to) => router.push(to)} /> */
export function Command({ items, onSelect, label, placeholder = "Search...", title = "Search", empty = "Nothing found.", shortcut = "k", filters = false, groupIcons, limit = 0, seeAll = "See all", portal = true, className }: CommandProps) {
  // False while rendering on a server, true in the browser: portals need document.body.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const id = useId();
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<string | null>(null);
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const groups = commandGroups(items);
  const labels = groups.map((g) => g.label).filter(Boolean);
  const order = groups.flatMap((g) => g.items.map((x) => x.index));
  const viewOf = (q: string, g: string | null) => commandView(items, q, g, limit);
  const view = viewOf(query, group);
  const firstOf = (q: string, g: string | null) => {
    const v = viewOf(q, g);
    return commandStep(order, (i) => v.shown[i] && !items[i].disabled, -1, 1);
  };
  const usable = (i: number) => view.shown[i] && !items[i].disabled;
  const optionId = (i: number) => `${id}-option-${i}`;

  const service = useMachine(zag.machine, {
    id,
    dir: useDir(),
    initialFocusEl: () => input.current,
    onOpenChange: ({ open }) => {
      if (!open) return;
      setQuery("");
      setGroup(null);
      setActive(firstOf("", null));
    },
  });
  const api = zag.connect(service, normalizeProps);

  const search = (q: string) => {
    setQuery(q);
    setActive(firstOf(q, group));
  };
  const narrow = (g: string | null) => {
    setGroup(g);
    setActive(firstOf(query, g));
    input.current?.focus();
  };
  const pick = (i: number) => {
    if (i < 0 || items[i].disabled) return;
    onSelect?.(items[i].value);
    api.setOpen(false);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setActive(commandStep(order, usable, active, event.key === "ArrowDown" ? 1 : -1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      pick(active);
    } else if (event.key === "Backspace" && !query && group !== null) {
      narrow(null);
    }
  };
  useEffect(() => {
    document.getElementById(`${id}-option-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [id, active]);
  useEffect(() => {
    if (!shortcut) return;
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key.toLowerCase() !== shortcut || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      service.send({ type: "OPEN" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shortcut, service]);

  const nothing = !view.shown.some(Boolean);
  return (
    <>
      {/* Named by its label when it shows one, else by the title (in sr-only text, not aria-label, so the
          name always holds the text on the button); the ⌘K hint is for the eye, aria-keyshortcuts says it. */}
      <button {...api.getTriggerProps()} aria-keyshortcuts={shortcut ? `Meta+${shortcut.toUpperCase()} Control+${shortcut.toUpperCase()}` : undefined} className={cn(classes.trigger, className)}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
        {label ? <span className={classes.triggerLabel}>{label}</span> : <span className="sr-only">{title}</span>}
        {shortcut && <span aria-hidden="true">⌘{shortcut.toUpperCase()}</span>}
      </button>
      {(() => {
        const layer = (
      <div className={classes.layer}>
      <div {...api.getBackdropProps()} className={classes.backdrop} />
      <div {...api.getPositionerProps()} className={classes.positioner}>
        <div {...api.getContentProps()} data-midone="command" className={classes.content}>
          <h2 {...api.getTitleProps()} className={classes.title}>{title}</h2>
          <div className={classes.search}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m21 21-4.34-4.34" /><circle cx="11" cy="11" r="8" /></svg>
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
            <button type="button" aria-label="Close" className={classes.close} onClick={() => api.setOpen(false)}>esc</button>
          </div>
          {filters && labels.length > 0 && (
            <div role="group" aria-label="Search in" className={classes.filters}>
              {labels.map((g) => (
                <button
                  key={g}
                  type="button"
                  aria-pressed={group === g ? "true" : "false"}
                  data-selected={group === g ? "" : undefined}
                  className={classes.filter}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => narrow(group === g ? null : g)}
                >
                  {groupIcons?.[g]}{g}
                </button>
              ))}
            </div>
          )}
          <div role="listbox" id={`${id}-list`} aria-label={title} className={classes.list}>
            {groups.map((g, gi) => (
              <div key={gi} role="group" hidden={!g.items.some((x) => view.shown[x.index])} className={classes.group}>
                {g.label && (
                  <div className={classes.groupHead}>
                    <span className={classes.groupLabel}>{g.label}</span>
                    {limit > 0 && <button type="button" tabIndex={-1} hidden={!view.more[g.label]} className={classes.seeAll} onMouseDown={(e) => e.preventDefault()} onClick={() => narrow(g.label)}>{seeAll}</button>}
                  </div>
                )}
                {g.items.map(({ item, index }) => (
                  <div
                    key={index}
                    id={optionId(index)}
                    role="option"
                    aria-selected={String(index === active) as "true" | "false"}
                    aria-disabled={item.disabled || undefined}
                    data-highlighted={index === active ? "" : undefined}
                    data-disabled={item.disabled ? "" : undefined}
                    hidden={!view.shown[index]}
                    tabIndex={-1}
                    className={classes.item}
                    onPointerMove={() => !item.disabled && index !== active && setActive(index)}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => pick(index)}
                  >
                    {(item.image || item.icon) && <span className={classes.media}>{item.image ? <img src={item.image} alt="" /> : item.icon}</span>}
                    <span className={classes.text}><span className={classes.label}>{item.label}</span>{item.description && <span className={classes.description}>{item.description}</span>}</span>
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
