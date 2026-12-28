import { createApp, defineAsyncComponent, type Component } from "vue";
import ButtonDemo from "./ButtonDemo.vue";
import InputDemo from "./InputDemo.vue";
import PinInputDemo from "./PinInputDemo.vue";
import RatingDemo from "./RatingDemo.vue";
import TagsInputDemo from "./TagsInputDemo.vue";
import NumberInputDemo from "./NumberInputDemo.vue";
import FileUploadDemo from "./FileUploadDemo.vue";
import ToggleGroupDemo from "./ToggleGroupDemo.vue";
import StepsDemo from "./StepsDemo.vue";
import HoverCardDemo from "./HoverCardDemo.vue";
import SwitchDemo from "./SwitchDemo.vue";
import CheckboxDemo from "./CheckboxDemo.vue";
import TabsDemo from "./TabsDemo.vue";
import DialogDemo from "./DialogDemo.vue";
import MenuDemo from "./MenuDemo.vue";
import ContextMenuDemo from "./ContextMenuDemo.vue";
import MenubarDemo from "./MenubarDemo.vue";
import SplitterDemo from "./SplitterDemo.vue";
import SkeletonDemo from "./SkeletonDemo.vue";
import SelectDemo from "./SelectDemo.vue";
import BadgeDemo from "./BadgeDemo.vue";
import AlertDemo from "./AlertDemo.vue";
import BoxDemo from "./BoxDemo.vue";
import TimelineDemo from "./TimelineDemo.vue";
import FloatingPanelDemo from "./FloatingPanelDemo.vue";
import BreadcrumbDemo from "./BreadcrumbDemo.vue";
import AvatarDemo from "./AvatarDemo.vue";
import FieldDemo from "./FieldDemo.vue";
import ProgressDemo from "./ProgressDemo.vue";
import TableDemo from "./TableDemo.vue";
import AccordionDemo from "./AccordionDemo.vue";
import PopoverDemo from "./PopoverDemo.vue";
import SheetDemo from "./SheetDemo.vue";
import SliderDemo from "./SliderDemo.vue";
import PaginationDemo from "./PaginationDemo.vue";
import ScrollAreaDemo from "./ScrollAreaDemo.vue";
import ToastDemo from "./ToastDemo.vue";
import ComboboxDemo from "./ComboboxDemo.vue";
import CarouselDemo from "./CarouselDemo.vue";
import DatePickerDemo from "./DatePickerDemo.vue";
import FileIconDemo from "./FileIconDemo.vue";
import AnimatedNumberDemo from "./AnimatedNumberDemo.vue";
import ElasticSliderDemo from "./ElasticSliderDemo.vue";
import RangeHistogramDemo from "./RangeHistogramDemo.vue";
import ImageCompareDemo from "./ImageCompareDemo.vue";
import ActivityHeatmapDemo from "./ActivityHeatmapDemo.vue";
import CalendarDemo from "./CalendarDemo.vue";
import HoldToConfirmDemo from "./HoldToConfirmDemo.vue";
import IllustrationDemo from "./IllustrationDemo.vue";
import CommandDemo from "./CommandDemo.vue";

// Chart.js and MapLibre are two thirds of the demos' weight, and only the Chart and Map pages
// show them, so those two load when their demo is first shown.
const ChartDemo = defineAsyncComponent(() => import("./ChartDemo.vue"));
const MapDemo = defineAsyncComponent(() => import("./MapDemo.vue"));

// Blocks show only on their own pages (never in the playground, whose demos are compared
// across stacks at rest: a block's timers never rest), so they load when one is shown.
const BLOCKS: Record<string, Component> = {
  "agent-runs": defineAsyncComponent(() => import("../../registry/vue/blocks/AgentRuns.vue")),
  "connect-apps": defineAsyncComponent(() => import("../../registry/vue/blocks/ConnectApps.vue")),
  "voice-assistant": defineAsyncComponent(() => import("../../registry/vue/blocks/VoiceAssistant.vue")),
  "prompt-box": defineAsyncComponent(() => import("../../registry/vue/blocks/PromptBox.vue")),
  "call-recap": defineAsyncComponent(() => import("../../registry/vue/blocks/CallRecap.vue")),
  "compare-answers": defineAsyncComponent(() => import("../../registry/vue/blocks/CompareAnswers.vue")),
  "menu-photos": defineAsyncComponent(() => import("../../registry/vue/blocks/MenuPhotos.vue")),
  "plain-reply": defineAsyncComponent(() => import("../../registry/vue/blocks/PlainReply.vue")),
  "chart-answer": defineAsyncComponent(() => import("../../registry/vue/blocks/ChartAnswer.vue")),
  "usage-limit": defineAsyncComponent(() => import("../../registry/vue/blocks/UsageLimit.vue")),
  "streaming-table": defineAsyncComponent(() => import("../../registry/vue/blocks/StreamingTable.vue")),
  "cited-answer": defineAsyncComponent(() => import("../../registry/vue/blocks/CitedAnswer.vue")),
  "assistant-picker": defineAsyncComponent(() => import("../../registry/vue/blocks/AssistantPicker.vue")),
  "prompt-improver": defineAsyncComponent(() => import("../../registry/vue/blocks/PromptImprover.vue")),
  "assistant-message": defineAsyncComponent(() => import("../../registry/vue/blocks/AssistantMessage.vue")),
  "thinking-steps": defineAsyncComponent(() => import("../../registry/vue/blocks/ThinkingSteps.vue")),
  "source-quote": defineAsyncComponent(() => import("../../registry/vue/blocks/SourceQuote.vue")),
  "effort-dial": defineAsyncComponent(() => import("../../registry/vue/blocks/EffortDial.vue")),
  "starter-prompts": defineAsyncComponent(() => import("../../registry/vue/blocks/StarterPrompts.vue")),
  "answer-feedback": defineAsyncComponent(() => import("../../registry/vue/blocks/AnswerFeedback.vue")),
  "review-queue": defineAsyncComponent(() => import("../../registry/vue/blocks/ReviewQueue.vue")),
};

const demos: Record<string, Component> = { button: ButtonDemo, input: InputDemo, switch: SwitchDemo, checkbox: CheckboxDemo, tabs: TabsDemo, dialog: DialogDemo, menu: MenuDemo, select: SelectDemo, badge: BadgeDemo, alert: AlertDemo, box: BoxDemo, breadcrumb: BreadcrumbDemo, avatar: AvatarDemo, field: FieldDemo, progress: ProgressDemo, table: TableDemo, accordion: AccordionDemo, popover: PopoverDemo, sheet: SheetDemo, slider: SliderDemo, pagination: PaginationDemo, "scroll-area": ScrollAreaDemo, toast: ToastDemo, combobox: ComboboxDemo, carousel: CarouselDemo, "date-picker": DatePickerDemo, chart: ChartDemo, map: MapDemo, "file-icon": FileIconDemo, "animated-number": AnimatedNumberDemo, "elastic-slider": ElasticSliderDemo, "range-histogram": RangeHistogramDemo, "image-compare": ImageCompareDemo, "activity-heatmap": ActivityHeatmapDemo, calendar: CalendarDemo, "hold-to-confirm": HoldToConfirmDemo, illustration: IllustrationDemo, command: CommandDemo, timeline: TimelineDemo, "floating-panel": FloatingPanelDemo, "pin-input": PinInputDemo, "rating": RatingDemo, "tags-input": TagsInputDemo, "number-input": NumberInputDemo, "file-upload": FileUploadDemo, "toggle-group": ToggleGroupDemo, "steps": StepsDemo, "hover-card": HoverCardDemo, "context-menu": ContextMenuDemo, menubar: MenubarDemo, splitter: SplitterDemo, skeleton: SkeletonDemo };
let mounted = 0;
/** One demo into `el`; returns what takes it out again. */
export function mountVueDemo(name: string, el: HTMLElement) {
  const app = createApp(demos[name] ?? BLOCKS[name]);
  app.config.idPrefix = `${name}-${++mounted}`;
  app.mount(el);
  return () => app.unmount();
}

export function mountVue() {
  for (const [name, demo] of Object.entries(demos)) {
    // Several Vue apps on one page each count useId() from 0; a prefix keeps their ids
    // apart, or Zag finds another app's element by the same id.
    const app = createApp(demo);
    app.config.idPrefix = name;
    app.mount(`#${name}-vue`);
  }
}
