import * as zag from "@zag-js/menu";
import { normalizeProps, useMachine } from "@zag-js/react";
import { useId, useState, type KeyboardEvent } from "react";
import { cn } from "./cn";
import { MenuPopup, type MenuItem } from "./menu";

import { useDir } from "./dir";
// @midone-classes menubar (written by npm run sync from spec/menubar.js: change them there)
const classes = {
  root: "flex h-10 items-center gap-0.5",
  trigger: "flex h-8 cursor-default items-center rounded-control px-2.5 text-sm font-medium outline-none select-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring data-[state=open]:bg-accent",
} as const;
// @end

export type MenubarMenu = { value: string; label: string; items: MenuItem[] };
export type MenubarProps = {
  menus: MenubarMenu[];
  /** An item picked, in any of the menus. */
  onSelect?: (value: string) => void;
  /** The ticked checkbox items and picked radio items of every menu. */
  checked?: string[];
  defaultChecked?: string[];
  onCheckedChange?: (values: string[]) => void;
  picked?: Record<string, string>;
  defaultPicked?: Record<string, string>;
  onPickedChange?: (picked: Record<string, string>) => void;
  className?: string;
};

/** <Menubar menus={[{ value: "file", label: "File", items: [{ value: "new", label: "New", shortcut: "⌘N" }] }]} onSelect={run} /> */
export function Menubar({ menus, className, checked, defaultChecked = [], onCheckedChange, picked, defaultPicked = {}, onPickedChange, onSelect }: MenubarProps) {
  // Which menu is open: one at a time, and once one is, the others open on hover.
  const [open, setOpen] = useState<string | null>(null);
  // The ticked and picked items of every menu, kept here unless given.
  const [ownChecked, setOwnChecked] = useState(defaultChecked);
  const [ownPicked, setOwnPicked] = useState(defaultPicked);
  const list = {
    onSelect,
    checked: checked ?? ownChecked,
    onCheckedChange: (values: string[]) => { setOwnChecked(values); onCheckedChange?.(values); },
    picked: picked ?? ownPicked,
    onPickedChange: (next: Record<string, string>) => { setOwnPicked(next); onPickedChange?.(next); },
  };
  const go = (from: string, step: number) => setOpen(menus[(menus.findIndex((m) => m.value === from) + step + menus.length) % menus.length].value);
  return (
    <div role="menubar" data-midone="menubar" className={cn(classes.root, className)}>
      {menus.map((menu) => (
        <MenubarMenu key={menu.value} menu={menu} open={open === menu.value} barOpen={open !== null} onOpenChange={(on) => setOpen((now) => (on ? menu.value : now === menu.value ? null : now))} onStep={(step) => go(menu.value, step)} {...list} />
      ))}
    </div>
  );
}

function MenubarMenu({ menu, open, barOpen, onOpenChange, onStep, ...list }: Omit<MenubarProps, "menus" | "className"> & { menu: MenubarMenu; open: boolean; barOpen: boolean; onOpenChange: (open: boolean) => void; onStep: (step: number) => void }) {
  const service = useMachine(zag.machine, { id: useId(), dir: useDir(), open, onOpenChange: (d) => onOpenChange(d.open), positioning: { strategy: "fixed", placement: "bottom-start", gutter: 4 }, onSelect: (d) => list.onSelect?.(d.value) });
  const api = zag.connect(service, normalizeProps);
  // Left and right go along the bar (mirrored right to left), except the key that opens a submenu.
  const onKeyDown = (event: KeyboardEvent) => {
    const item = event.target as HTMLElement;
    const rtl = getComputedStyle(item).direction === "rtl";
    if (event.key === (rtl ? "ArrowLeft" : "ArrowRight") && item.getAttribute("aria-haspopup") === "menu") return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    onStep((event.key === "ArrowLeft") !== rtl ? -1 : 1);
  };
  return (
    <div className="contents" onKeyDownCapture={onKeyDown}>
      <button {...api.getTriggerProps()} role="menuitem" onPointerEnter={() => barOpen && !open && onOpenChange(true)} className={classes.trigger}>{menu.label}</button>
      <MenuPopup api={api} service={service} items={menu.items} {...list} />
    </div>
  );
}
