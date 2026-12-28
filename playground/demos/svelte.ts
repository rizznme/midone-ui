import { mount, unmount, type Component } from "svelte";
import ButtonDemo from "./ButtonDemo.svelte";
import InputDemo from "./InputDemo.svelte";
import PinInputDemo from "./PinInputDemo.svelte";
import RatingDemo from "./RatingDemo.svelte";
import TagsInputDemo from "./TagsInputDemo.svelte";
import NumberInputDemo from "./NumberInputDemo.svelte";
import FileUploadDemo from "./FileUploadDemo.svelte";
import ToggleGroupDemo from "./ToggleGroupDemo.svelte";
import StepsDemo from "./StepsDemo.svelte";
import HoverCardDemo from "./HoverCardDemo.svelte";
import SwitchDemo from "./SwitchDemo.svelte";
import CheckboxDemo from "./CheckboxDemo.svelte";
import TabsDemo from "./TabsDemo.svelte";
import DialogDemo from "./DialogDemo.svelte";
import MenuDemo from "./MenuDemo.svelte";
import ContextMenuDemo from "./ContextMenuDemo.svelte";
import MenubarDemo from "./MenubarDemo.svelte";
import SplitterDemo from "./SplitterDemo.svelte";
import SkeletonDemo from "./SkeletonDemo.svelte";
import SelectDemo from "./SelectDemo.svelte";
import BadgeDemo from "./BadgeDemo.svelte";
import AlertDemo from "./AlertDemo.svelte";
import BoxDemo from "./BoxDemo.svelte";
import TimelineDemo from "./TimelineDemo.svelte";
import FloatingPanelDemo from "./FloatingPanelDemo.svelte";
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
import FileIconDemo from "./FileIconDemo.svelte";
import AnimatedNumberDemo from "./AnimatedNumberDemo.svelte";
import ElasticSliderDemo from "./ElasticSliderDemo.svelte";
import RangeHistogramDemo from "./RangeHistogramDemo.svelte";
import ImageCompareDemo from "./ImageCompareDemo.svelte";
import ActivityHeatmapDemo from "./ActivityHeatmapDemo.svelte";
import CalendarDemo from "./CalendarDemo.svelte";
import HoldToConfirmDemo from "./HoldToConfirmDemo.svelte";
import IllustrationDemo from "./IllustrationDemo.svelte";
import CommandDemo from "./CommandDemo.svelte";

const demos: Record<string, Component> = { button: ButtonDemo, input: InputDemo, switch: SwitchDemo, checkbox: CheckboxDemo, tabs: TabsDemo, dialog: DialogDemo, menu: MenuDemo, select: SelectDemo, badge: BadgeDemo, alert: AlertDemo, box: BoxDemo, breadcrumb: BreadcrumbDemo, avatar: AvatarDemo, field: FieldDemo, progress: ProgressDemo, table: TableDemo, accordion: AccordionDemo, popover: PopoverDemo, sheet: SheetDemo, slider: SliderDemo, pagination: PaginationDemo, "scroll-area": ScrollAreaDemo, toast: ToastDemo, combobox: ComboboxDemo, carousel: CarouselDemo, "date-picker": DatePickerDemo, "file-icon": FileIconDemo, "animated-number": AnimatedNumberDemo, "elastic-slider": ElasticSliderDemo, "range-histogram": RangeHistogramDemo, "image-compare": ImageCompareDemo, "activity-heatmap": ActivityHeatmapDemo, calendar: CalendarDemo, "hold-to-confirm": HoldToConfirmDemo, illustration: IllustrationDemo, command: CommandDemo, timeline: TimelineDemo, "floating-panel": FloatingPanelDemo, "pin-input": PinInputDemo, "rating": RatingDemo, "tags-input": TagsInputDemo, "number-input": NumberInputDemo, "file-upload": FileUploadDemo, "toggle-group": ToggleGroupDemo, "steps": StepsDemo, "hover-card": HoverCardDemo, "context-menu": ContextMenuDemo, menubar: MenubarDemo, splitter: SplitterDemo, skeleton: SkeletonDemo };
// Chart.js and MapLibre are two thirds of the demos' weight, and only the Chart and Map pages
// show them, so those two load when their demo is first shown.
const LAZY: Record<string, () => Promise<{ default: Component }>> = { chart: () => import("./ChartDemo.svelte"), map: () => import("./MapDemo.svelte") };
// Blocks show only on their own pages (never in the playground, whose demos are compared
// across stacks at rest: a block's timers never rest), so they load when one is shown.
const BLOCKS: Record<string, () => Promise<{ default: Component }>> = {
  "agent-runs": () => import("../../registry/svelte/blocks/AgentRuns.svelte"),
  "connect-apps": () => import("../../registry/svelte/blocks/ConnectApps.svelte"),
  "voice-assistant": () => import("../../registry/svelte/blocks/VoiceAssistant.svelte"),
  "prompt-box": () => import("../../registry/svelte/blocks/PromptBox.svelte"),
  "call-recap": () => import("../../registry/svelte/blocks/CallRecap.svelte"),
  "compare-answers": () => import("../../registry/svelte/blocks/CompareAnswers.svelte"),
  "menu-photos": () => import("../../registry/svelte/blocks/MenuPhotos.svelte"),
  "plain-reply": () => import("../../registry/svelte/blocks/PlainReply.svelte"),
  "chart-answer": () => import("../../registry/svelte/blocks/ChartAnswer.svelte"),
  "usage-limit": () => import("../../registry/svelte/blocks/UsageLimit.svelte"),
  "streaming-table": () => import("../../registry/svelte/blocks/StreamingTable.svelte"),
  "cited-answer": () => import("../../registry/svelte/blocks/CitedAnswer.svelte"),
  "assistant-picker": () => import("../../registry/svelte/blocks/AssistantPicker.svelte"),
  "prompt-improver": () => import("../../registry/svelte/blocks/PromptImprover.svelte"),
  "assistant-message": () => import("../../registry/svelte/blocks/AssistantMessage.svelte"),
  "thinking-steps": () => import("../../registry/svelte/blocks/ThinkingSteps.svelte"),
  "source-quote": () => import("../../registry/svelte/blocks/SourceQuote.svelte"),
  "effort-dial": () => import("../../registry/svelte/blocks/EffortDial.svelte"),
  "starter-prompts": () => import("../../registry/svelte/blocks/StarterPrompts.svelte"),
  "answer-feedback": () => import("../../registry/svelte/blocks/AnswerFeedback.svelte"),
  "review-queue": () => import("../../registry/svelte/blocks/ReviewQueue.svelte"),
};

/** One demo into `el`; returns what takes it out again. */
export function mountSvelteDemo(name: string, el: HTMLElement) {
  let demo: ReturnType<typeof mount> | undefined;
  let stopped = false;
  const start = (component: Component) => {
    if (!stopped) demo = mount(component, { target: el });
  };
  const later = LAZY[name] ?? BLOCKS[name];
  if (later) later().then((m) => start(m.default));
  else start(demos[name]);
  return () => {
    stopped = true;
    if (demo) unmount(demo);
  };
}

export function mountSvelte() {
  for (const name of [...Object.keys(demos), ...Object.keys(LAZY)]) mountSvelteDemo(name, document.getElementById(`${name}-svelte`)!);
}
