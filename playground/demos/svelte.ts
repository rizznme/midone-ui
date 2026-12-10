import { mount, unmount, type Component } from "svelte";
import ButtonDemo from "./ButtonDemo.svelte";
import InputDemo from "./InputDemo.svelte";
import SwitchDemo from "./SwitchDemo.svelte";
import CheckboxDemo from "./CheckboxDemo.svelte";
import TabsDemo from "./TabsDemo.svelte";
import DialogDemo from "./DialogDemo.svelte";
import MenuDemo from "./MenuDemo.svelte";
import SelectDemo from "./SelectDemo.svelte";
import BadgeDemo from "./BadgeDemo.svelte";
import AlertDemo from "./AlertDemo.svelte";
import BoxDemo from "./BoxDemo.svelte";
import BreadcrumbDemo from "./BreadcrumbDemo.svelte";
import AvatarDemo from "./AvatarDemo.svelte";
import FieldDemo from "./FieldDemo.svelte";
import ProgressDemo from "./ProgressDemo.svelte";
import TableDemo from "./TableDemo.svelte";
import AccordionDemo from "./AccordionDemo.svelte";
import PopoverDemo from "./PopoverDemo.svelte";
import SheetDemo from "./SheetDemo.svelte";
import SliderDemo from "./SliderDemo.svelte";
import PaginationDemo from "./PaginationDemo.svelte";
import ScrollAreaDemo from "./ScrollAreaDemo.svelte";
import ToastDemo from "./ToastDemo.svelte";
import ComboboxDemo from "./ComboboxDemo.svelte";
import CarouselDemo from "./CarouselDemo.svelte";
import DatePickerDemo from "./DatePickerDemo.svelte";
import ChartDemo from "./ChartDemo.svelte";
import MapDemo from "./MapDemo.svelte";
import FileIconDemo from "./FileIconDemo.svelte";
import IllustrationDemo from "./IllustrationDemo.svelte";
import CommandDemo from "./CommandDemo.svelte";

const demos: Record<string, Component> = { button: ButtonDemo, input: InputDemo, switch: SwitchDemo, checkbox: CheckboxDemo, tabs: TabsDemo, dialog: DialogDemo, menu: MenuDemo, select: SelectDemo, badge: BadgeDemo, alert: AlertDemo, box: BoxDemo, breadcrumb: BreadcrumbDemo, avatar: AvatarDemo, field: FieldDemo, progress: ProgressDemo, table: TableDemo, accordion: AccordionDemo, popover: PopoverDemo, sheet: SheetDemo, slider: SliderDemo, pagination: PaginationDemo, "scroll-area": ScrollAreaDemo, toast: ToastDemo, combobox: ComboboxDemo, carousel: CarouselDemo, "date-picker": DatePickerDemo, chart: ChartDemo, map: MapDemo, "file-icon": FileIconDemo, illustration: IllustrationDemo, command: CommandDemo };
/** One demo into `el`; returns what takes it out again. */
export function mountSvelteDemo(name: string, el: HTMLElement) {
  const demo = mount(demos[name], { target: el });
  return () => unmount(demo);
}

export function mountSvelte() {
  for (const [name, demo] of Object.entries(demos)) mount(demo, { target: document.getElementById(`${name}-svelte`)! });
}
