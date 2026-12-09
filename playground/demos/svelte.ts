import { mount, type Component } from "svelte";
import ButtonDemo from "./ButtonDemo.svelte";
import InputDemo from "./InputDemo.svelte";
import SwitchDemo from "./SwitchDemo.svelte";
import CheckboxDemo from "./CheckboxDemo.svelte";
import TabsDemo from "./TabsDemo.svelte";
import DialogDemo from "./DialogDemo.svelte";
import MenuDemo from "./MenuDemo.svelte";
import SelectDemo from "./SelectDemo.svelte";

const demos: Record<string, Component> = { button: ButtonDemo, input: InputDemo, switch: SwitchDemo, checkbox: CheckboxDemo, tabs: TabsDemo, dialog: DialogDemo, menu: MenuDemo, select: SelectDemo };
export function mountSvelte() {
  for (const [name, demo] of Object.entries(demos)) mount(demo, { target: document.getElementById(`${name}-svelte`)! });
}
