import type { Component } from "svelte";

/** icon: a component drawn before the label, e.g. icon: User from @lucide/svelte. A submenu opens
 *  its own items beside it; radio items with the same name pick one of them; a label heads the
 *  items after it. */
export type MenuItem =
  | { type?: "checkbox"; value: string; label: string; shortcut?: string; icon?: Component; disabled?: boolean }
  | { type: "radio"; name: string; value: string; label: string; disabled?: boolean }
  | { type: "submenu"; value: string; label: string; icon?: Component; disabled?: boolean; items: MenuItem[] }
  | { type: "label"; label: string }
  | { type: "separator" };

/** What the items share with the menu they are in, submenus included. */
export type MenuState = { ticked: string[]; tick: (value: string, on: boolean) => void; picked: Record<string, string>; pick: (name: string, value: string) => void; select: (value: string) => void };
