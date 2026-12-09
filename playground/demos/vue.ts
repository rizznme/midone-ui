import { createApp, type Component } from "vue";
import ButtonDemo from "./ButtonDemo.vue";
import InputDemo from "./InputDemo.vue";
import SwitchDemo from "./SwitchDemo.vue";
import CheckboxDemo from "./CheckboxDemo.vue";
import TabsDemo from "./TabsDemo.vue";
import DialogDemo from "./DialogDemo.vue";
import MenuDemo from "./MenuDemo.vue";
import SelectDemo from "./SelectDemo.vue";
import BadgeDemo from "./BadgeDemo.vue";
import AlertDemo from "./AlertDemo.vue";
import BoxDemo from "./BoxDemo.vue";
import BreadcrumbDemo from "./BreadcrumbDemo.vue";
import AvatarDemo from "./AvatarDemo.vue";
import FieldDemo from "./FieldDemo.vue";
import ProgressDemo from "./ProgressDemo.vue";
import TableDemo from "./TableDemo.vue";

const demos: Record<string, Component> = { button: ButtonDemo, input: InputDemo, switch: SwitchDemo, checkbox: CheckboxDemo, tabs: TabsDemo, dialog: DialogDemo, menu: MenuDemo, select: SelectDemo, badge: BadgeDemo, alert: AlertDemo, box: BoxDemo, breadcrumb: BreadcrumbDemo, avatar: AvatarDemo, field: FieldDemo, progress: ProgressDemo, table: TableDemo };
export function mountVue() {
  for (const [name, demo] of Object.entries(demos)) createApp(demo).mount(`#${name}-vue`);
}
