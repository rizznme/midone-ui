import { createApp, type Component } from "vue";
import ButtonDemo from "./ButtonDemo.vue";
import InputDemo from "./InputDemo.vue";
import SwitchDemo from "./SwitchDemo.vue";
import CheckboxDemo from "./CheckboxDemo.vue";
import TabsDemo from "./TabsDemo.vue";
import DialogDemo from "./DialogDemo.vue";
import MenuDemo from "./MenuDemo.vue";
import SelectDemo from "./SelectDemo.vue";

const demos: Record<string, Component> = { button: ButtonDemo, input: InputDemo, switch: SwitchDemo, checkbox: CheckboxDemo, tabs: TabsDemo, dialog: DialogDemo, menu: MenuDemo, select: SelectDemo };
export function mountVue() {
  for (const [name, demo] of Object.entries(demos)) createApp(demo).mount(`#${name}-vue`);
}
