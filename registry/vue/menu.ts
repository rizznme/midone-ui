import type { Component } from "vue";

/** icon: a component drawn before the label, e.g. :icon="User" from @lucide/vue. A submenu opens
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

/** The state Menu, Context Menu and Menubar give their items, from their v-model:checked and v-model:picked. */
export function menuState(ticked: { value: string[] }, picked: { value: Record<string, string> }, select: (value: string) => void): MenuState {
  return {
    ticked: ticked.value,
    tick: (value, on) => (ticked.value = on ? [...ticked.value, value] : ticked.value.filter((v) => v !== value)),
    picked: picked.value,
    pick: (name, value) => (picked.value = { ...picked.value, [name]: value }),
    select,
  };
}
