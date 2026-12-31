import * as zag from "@zag-js/menu";
import { normalizeProps, useMachine } from "@zag-js/react";
import { createElement, isValidElement, useEffect, useId, useState, type ComponentType, type ReactNode } from "react";
import { cn } from "./cn";

import { useDir } from "./dir";
// @midone-classes menu (written by npm run sync from spec/menu.js: change them there)
const classes = {
  positioner: "z-50",
  content: "min-w-48 p-1.5 rounded-box border border-border bg-popover text-foreground shadow-popup outline-none origin-(--transform-origin) transition-[opacity,scale,translate,display] ease-out transition-discrete starting:scale-96 starting:opacity-0 data-[state=closed]:scale-96 data-[state=closed]:opacity-0 duration-150 data-[state=closed]:duration-100",
  item: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50",
  shortcut: "ms-auto ps-4 text-xs text-muted-foreground",
  icon: "flex size-4 shrink-0 items-center justify-center text-muted-foreground [&>svg]:size-4",
  header: "mb-1.5 border-b border-border px-2.5 pt-1.5 pb-2.5",
  separator: "my-1.5 border-border",
  check: "flex size-4 shrink-0 items-center justify-center rounded-[5px] border border-input bg-card text-primary-foreground in-data-[state=checked]:border-primary in-data-[state=checked]:bg-primary [&_svg]:size-3",
  radio: "flex size-4 shrink-0 items-center justify-center rounded-full border border-input bg-card in-data-[state=checked]:border-primary in-data-[state=checked]:bg-primary",
  dot: "size-1.5 rounded-full bg-primary-foreground",
  label: "px-2.5 pt-1.5 pb-1 text-xs font-medium text-muted-foreground",
  subtrigger: "flex cursor-pointer items-center gap-2.5 rounded-item px-2.5 py-1.5 outline-none select-none data-highlighted:bg-accent data-disabled:cursor-not-allowed data-disabled:opacity-50 data-[state=open]:bg-accent",
  chevron: "ms-auto size-4 shrink-0 text-muted-foreground rtl:-scale-x-100",
} as const;
// @end

/** icon: drawn before the label, e.g. icon: <User />. A submenu opens its own items beside it;
 *  radio items with the same name pick one of them; a label heads the items after it. */
/** An icon given as an element (<Star />) or as the component itself (Star). */
const iconOf = (icon: ReactNode | ComponentType) => (typeof icon === "function" || (typeof icon === "object" && icon !== null && "$$typeof" in icon && !isValidElement(icon)) ? createElement(icon as ComponentType) : (icon as ReactNode))
export type MenuItem =
  | { type?: "checkbox"; value: string; label: string; shortcut?: string; icon?: ReactNode | ComponentType; disabled?: boolean }
  | { type: "radio"; name: string; value: string; label: string; disabled?: boolean }
  | { type: "submenu"; value: string; label: string; icon?: ReactNode | ComponentType; disabled?: boolean; items: MenuItem[] }
  | { type: "label"; label: string }
  | { type: "separator" };

/** What the items share with the menu they are in, submenus included. */
type MenuState = { ticked: string[]; tick: (value: string, on: boolean) => void; picked: Record<string, string>; pick: (name: string, value: string) => void; select: (value: string) => void };

export type MenuListProps = {
  items: MenuItem[];
  onSelect?: (value: string) => void;
  /** Sits above the items, ruled off from them: who is signed in, say. */
  header?: ReactNode;
  /** The ticked checkbox items (their values), and what to do when that changes. */
  checked?: string[];
  defaultChecked?: string[];
  onCheckedChange?: (values: string[]) => void;
  /** The picked radio item of each name ({ sort: "newest" }), and what to do when that changes. */
  picked?: Record<string, string>;
  defaultPicked?: Record<string, string>;
  onPickedChange?: (picked: Record<string, string>) => void;
  className?: string;
};

export type MenuProps = MenuListProps & {
  /** The button that opens it: trigger={(props) => <Button {...props}>Actions</Button>} */
  trigger: (props: Record<string, unknown>) => ReactNode;
  /** Open from code (a shortcut, say); leave it out to let the trigger open it. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: "bottom-start" | "bottom-end" | "bottom" | "top-start" | "top-end" | "top" | "right-start" | "left-start";
};

/** <Menu items={[{ value: "edit", label: "Edit" }, { type: "separator" }, { value: "delete", label: "Delete" }]} trigger={(props) => <Button {...props}>Actions</Button>} onSelect={run} /> */
export function Menu({ trigger, open, onOpenChange, placement = "bottom-start", ...list }: MenuProps) {
  const service = useMachine(zag.machine, { id: useId(), dir: useDir(), open, onOpenChange: (d) => onOpenChange?.(d.open), positioning: { strategy: "fixed", placement }, onSelect: (d) => list.onSelect?.(d.value) });
  const api = zag.connect(service, normalizeProps);
  return (
    <>
      {trigger(api.getTriggerProps())}
      <MenuPopup api={api} service={service} {...list} />
    </>
  );
}

/** The open list of a menu whose machine is made elsewhere (Context Menu, Menubar): its items,
 *  and the ticked and picked ones, kept here unless given. */
export function MenuPopup({ api, service, items, onSelect, header, checked, defaultChecked = [], onCheckedChange, picked, defaultPicked = {}, onPickedChange, className }: MenuListProps & { api: zag.Api; service: zag.Service }) {
  const [ownTicked, setOwnTicked] = useState(defaultChecked);
  const [ownPicked, setOwnPicked] = useState(defaultPicked);
  const ticked = checked ?? ownTicked;
  const chosen = picked ?? ownPicked;
  const state: MenuState = {
    ticked,
    tick: (value, on) => {
      const next = on ? [...ticked, value] : ticked.filter((v) => v !== value);
      setOwnTicked(next);
      onCheckedChange?.(next);
    },
    picked: chosen,
    pick: (name, value) => {
      const next = { ...chosen, [name]: value };
      setOwnPicked(next);
      onPickedChange?.(next);
    },
    select: (value) => onSelect?.(value),
  };
  return (
    <div {...api.getPositionerProps()} className={classes.positioner}>
      <div {...api.getContentProps()} data-midone="menu" className={cn(classes.content, className)}>
        {header && <div className={classes.header}>{header}</div>}
        <MenuItems api={api} service={service} items={items} state={state} />
      </div>
    </div>
  );
}

const Check = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>;

function MenuItems({ api, service, items, state }: { api: zag.Api; service: zag.Service; items: MenuItem[]; state: MenuState }) {
  return items.map((item, i) => {
    if (item.type === "separator") return <hr key={i} {...api.getSeparatorProps()} className={classes.separator} />;
    if (item.type === "label") return <div key={i} className={classes.label}>{item.label}</div>;
    if (item.type === "submenu") return <MenuSub key={item.value} parent={api} parentService={service} item={item} state={state} />;
    if (item.type === "checkbox") {
      const option = { type: "checkbox" as const, value: item.value, disabled: item.disabled, closeOnSelect: false, checked: state.ticked.includes(item.value), onCheckedChange: (on: boolean) => state.tick(item.value, on) };
      return (
        <div key={item.value} {...api.getOptionItemProps(option)} className={classes.item}>
          <span className={classes.check}><span {...api.getItemIndicatorProps(option)}><Check /></span></span>
          {item.label}
        </div>
      );
    }
    if (item.type === "radio") {
      const option = { type: "radio" as const, value: item.value, disabled: item.disabled, closeOnSelect: false, checked: state.picked[item.name] === item.value, onCheckedChange: (on: boolean) => on && state.pick(item.name, item.value) };
      return (
        <div key={`${item.name}:${item.value}`} {...api.getOptionItemProps(option)} className={classes.item}>
          <span className={classes.radio}><span {...api.getItemIndicatorProps(option)} className={classes.dot} /></span>
          {item.label}
        </div>
      );
    }
    return (
      <div key={item.value} {...api.getItemProps({ value: item.value, disabled: item.disabled })} className={classes.item}>
        {item.icon && <span className={classes.icon}>{iconOf(item.icon)}</span>}
        {item.label}
        {item.shortcut && <span className={classes.shortcut}>{item.shortcut}</span>}
      </div>
    );
  });
}

/** An item that opens a menu beside it: its own machine, told who its parent is. */
function MenuSub({ parent, parentService, item, state }: { parent: zag.Api; parentService: zag.Service; item: Extract<MenuItem, { type: "submenu" }>; state: MenuState }) {
  const service = useMachine(zag.machine, { id: useId(), dir: useDir(), positioning: { strategy: "fixed", placement: "right-start", gutter: 4 }, onSelect: (d) => state.select(d.value) });
  const api = zag.connect(service, normalizeProps);
  // Tie the two machines together: the parent opens this one from its item, this one closes the parent with it.
  useEffect(() => {
    zag.connect(parentService, normalizeProps).setChild(service);
    zag.connect(service, normalizeProps).setParent(parentService);
  }, [parentService, service]);
  return (
    <>
      <div {...parent.getTriggerItemProps(api)} data-disabled={item.disabled || undefined} className={classes.subtrigger}>
        {item.icon && <span className={classes.icon}>{iconOf(item.icon)}</span>}
        {item.label}
        <svg className={classes.chevron} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
      </div>
      <div {...api.getPositionerProps()} className={classes.positioner}>
        <div {...api.getContentProps()} data-midone="menu" className={classes.content}>
          <MenuItems api={api} service={service} items={item.items} state={state} />
        </div>
      </div>
    </>
  );
}
