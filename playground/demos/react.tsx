import { lazy, Suspense, useState } from "react";
import { createRoot } from "react-dom/client";
import { Button } from "../../registry/react/button";
import { Input, Textarea } from "../../registry/react/input";
import { PinInput } from "../../registry/react/pin-input";
import { Rating } from "../../registry/react/rating";
import { TagsInput } from "../../registry/react/tags-input";
import { NumberInput } from "../../registry/react/number-input";
import { FileUpload } from "../../registry/react/file-upload";
import { ToggleGroup } from "../../registry/react/toggle-group";
import { Steps } from "../../registry/react/steps";
import { HoverCard } from "../../registry/react/hover-card";
import { ContextMenu } from "../../registry/react/context-menu";
import { Menubar } from "../../registry/react/menubar";
import { Splitter } from "../../registry/react/splitter";
import { Skeleton } from "../../registry/react/skeleton";
import { Switch } from "../../registry/react/switch";
import { Checkbox } from "../../registry/react/checkbox";
import { RadioGroup } from "../../registry/react/radio-group";
import { Tabs } from "../../registry/react/tabs";
import { Dialog } from "../../registry/react/dialog";
import { Menu } from "../../registry/react/menu";
import { Select } from "../../registry/react/select";
import { Badge } from "../../registry/react/badge";
import { Alert } from "../../registry/react/alert";
import { Box } from "../../registry/react/box";
import { Timeline } from "../../registry/react/timeline";
import { FloatingPanel } from "../../registry/react/floating-panel";
import { Separator } from "../../registry/react/separator";
import { Breadcrumb } from "../../registry/react/breadcrumb";
import { Avatar } from "../../registry/react/avatar";
import { Field, Label } from "../../registry/react/field";
import { NativeSelect } from "../../registry/react/native-select";
import { Progress, ProgressCircle } from "../../registry/react/progress";
import { Table } from "../../registry/react/table";
import { Accordion } from "../../registry/react/accordion";
import { Popover } from "../../registry/react/popover";
import { Tooltip } from "../../registry/react/tooltip";
import { Sheet } from "../../registry/react/sheet";
import { Slider } from "../../registry/react/slider";
import { Pagination } from "../../registry/react/pagination";
import { ScrollArea } from "../../registry/react/scroll-area";
import { Toaster, toaster } from "../../registry/react/toast";
import { Combobox } from "../../registry/react/combobox";
import { Carousel } from "../../registry/react/carousel";
import { DatePicker } from "../../registry/react/date-picker";
import { FileIcon } from "../../registry/react/file-icon";
import { AnimatedNumber } from "../../registry/react/animated-number";
import { ElasticSlider } from "../../registry/react/elastic-slider";
import { RangeHistogram } from "../../registry/react/range-histogram";
import { ImageCompare } from "../../registry/react/image-compare";
import { ActivityHeatmap } from "../../registry/react/activity-heatmap";
import { HoldToConfirm } from "../../registry/react/hold-to-confirm";
import { Calendar } from "../../registry/react/calendar";
import { Illustration } from "../../registry/react/illustration";
import { Command } from "../../registry/react/command";
import { MENU_PICKED, CONTEXT_MENU, MENUBAR, MENUBAR_CHECKED, MENUBAR_PICKED, SPLIT, SPLIT_CLASS, SPLIT_PANEL_CLASS, BUTTON_LOOKS, BUTTON_SIZES, BUTTON_VARIANTS, INPUT_SIZES, PLANS, SIZES_T, TABS, MENU, CRUMBS, LONG_CRUMBS, COMMANDS, PHOTO, COLUMNS, ORDERS, FAQ, ROWS, CITIES, SLIDES, SLIDE_CLASS, MONTHS, SALES, BY_CHANNEL, SHARE, STORES, FILES, DISHES, label, TIMELINE, COUNT_START, TOTALS, USD, COUNT_CLASS, TOTAL_CLASS, VOLUME, RATE_BARS, RATE_RANGE, COMPARE_BEFORE, COMPARE_AFTER, COMPARE_CLASS, HEATMAP_DAYS, HEATMAP_END, SKILLS, SKILL_SERIES, GAUGE, CALENDAR_EVENTS, CALENDAR_TODAY, VIEWS, STYLES, SETUP, LABELS, RECEIPTS } from "../components";

// Chart.js and MapLibre are two thirds of the demos' weight, and only the Chart and Map pages
// show them, so those two load when their demo is first shown.
const Chart = lazy(() => import("../../registry/react/chart").then((m) => ({ default: m.Chart })));
const MapView = lazy(() => import("../../registry/react/map").then((m) => ({ default: m.MapView })));

// Blocks show only on their own pages (never in the playground, whose demos are compared
// across stacks at rest: a block's timers never rest), so they load when one is shown.
const BLOCKS: Record<string, () => JSX.Element> = {
  "agent-runs": lazy(() => import("../../registry/react/blocks/agent-runs").then((m) => ({ default: m.AgentRuns }))),
  "connect-apps": lazy(() => import("../../registry/react/blocks/connect-apps").then((m) => ({ default: m.ConnectApps }))),
  "voice-assistant": lazy(() => import("../../registry/react/blocks/voice-assistant").then((m) => ({ default: m.VoiceAssistant }))),
  "prompt-box": lazy(() => import("../../registry/react/blocks/prompt-box").then((m) => ({ default: m.PromptBox }))),
  "call-recap": lazy(() => import("../../registry/react/blocks/call-recap").then((m) => ({ default: m.CallRecap }))),
  "compare-answers": lazy(() => import("../../registry/react/blocks/compare-answers").then((m) => ({ default: m.CompareAnswers }))),
  "menu-photos": lazy(() => import("../../registry/react/blocks/menu-photos").then((m) => ({ default: m.MenuPhotos }))),
  "plain-reply": lazy(() => import("../../registry/react/blocks/plain-reply").then((m) => ({ default: m.PlainReply }))),
  "chart-answer": lazy(() => import("../../registry/react/blocks/chart-answer").then((m) => ({ default: m.ChartAnswer }))),
  "usage-limit": lazy(() => import("../../registry/react/blocks/usage-limit").then((m) => ({ default: m.UsageLimit }))),
  "streaming-table": lazy(() => import("../../registry/react/blocks/streaming-table").then((m) => ({ default: m.StreamingTable }))),
  "cited-answer": lazy(() => import("../../registry/react/blocks/cited-answer").then((m) => ({ default: m.CitedAnswer }))),
  "assistant-picker": lazy(() => import("../../registry/react/blocks/assistant-picker").then((m) => ({ default: m.AssistantPicker }))),
  "prompt-improver": lazy(() => import("../../registry/react/blocks/prompt-improver").then((m) => ({ default: m.PromptImprover }))),
  "assistant-message": lazy(() => import("../../registry/react/blocks/assistant-message").then((m) => ({ default: m.AssistantMessage }))),
  "thinking-steps": lazy(() => import("../../registry/react/blocks/thinking-steps").then((m) => ({ default: m.ThinkingSteps }))),
  "source-quote": lazy(() => import("../../registry/react/blocks/source-quote").then((m) => ({ default: m.SourceQuote }))),
  "effort-dial": lazy(() => import("../../registry/react/blocks/effort-dial").then((m) => ({ default: m.EffortDial }))),
  "starter-prompts": lazy(() => import("../../registry/react/blocks/starter-prompts").then((m) => ({ default: m.StarterPrompts }))),
  "answer-feedback": lazy(() => import("../../registry/react/blocks/answer-feedback").then((m) => ({ default: m.AnswerFeedback }))),
  "review-queue": lazy(() => import("../../registry/react/blocks/review-queue").then((m) => ({ default: m.ReviewQueue }))),
};

const demos: Record<string, () => JSX.Element> = {
  "context-menu": () => (
    <div>
      <ContextMenu items={CONTEXT_MENU} trigger={(props) => <div {...props} className={`${props.className} flex h-32 items-center justify-center rounded-box border border-dashed border-border text-muted-foreground`}>Right click here</div>} />
    </div>
  ),
  menubar: () => <Menubar menus={MENUBAR} defaultChecked={MENUBAR_CHECKED} defaultPicked={MENUBAR_PICKED} />,
  splitter: () => <Splitter grip className={SPLIT_CLASS} panels={SPLIT.map(({ text, ...p }) => ({ ...p, className: SPLIT_PANEL_CLASS, content: text }))} />,
  skeleton: () => (
    <div className="flex items-center gap-3" role="status" aria-busy="true" aria-label="Loading">
      <Skeleton circle className="size-10" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-4 w-32" />
      </div>
    </div>
  ),
  "pin-input": () => (
    <div className="flex flex-col gap-5">
      <PinInput label="Sign-in code" name="code" />
      <PinInput label="PIN" length={4} size="sm" mask defaultValue="12" name="pin" />
    </div>
  ),
  rating: () => (
    <div className="flex flex-col gap-5">
      <Rating label="How was it?" defaultValue={4} name="rating" />
      <Rating aria-label="Average score" defaultValue={3.5} allowHalf readOnly size="sm" name="average" />
    </div>
  ),
  "tags-input": () => <TagsInput label="Labels" defaultValue={LABELS} placeholder="Add a label" name="labels" className="max-w-sm" />,
  "number-input": () => <NumberInput label="Seats" defaultValue={5} min={1} max={20} name="seats" className="max-w-40" />,
  "file-upload": () => <FileUpload label="Receipts" accept={RECEIPTS} maxFiles={5} hint="Pictures or PDFs, up to 5" name="receipts" className="max-w-md" />,
  "toggle-group": () => (
    <div className="flex flex-col items-start gap-4">
      <ToggleGroup aria-label="View" items={VIEWS} defaultValue={["list"]} />
      <ToggleGroup aria-label="Text style" items={STYLES} multiple defaultValue={["bold"]} />
    </div>
  ),
  steps: () => <Steps steps={SETUP} defaultStep={1} className="max-w-xl" />,
  "hover-card": () => (
    <div>
      <HoverCard trigger={(props) => <a {...props} href="#amara" className="text-sm font-medium underline underline-offset-4">Amara Nwosu</a>}>
        <p className="text-sm font-medium">Amara Nwosu</p>
        <p className="mt-1 text-[13px] text-muted-foreground">Head of finance, Lagos. Approves refunds over $500.</p>
      </HoverCard>
    </div>
  ),
  button: () => (
    <div className="flex flex-col gap-3">
      {BUTTON_LOOKS.map((look) => (
        <div key={look} className="flex flex-wrap gap-2">
          {BUTTON_VARIANTS.map((v) => <Button key={v} look={look} variant={v}>{label(v)}</Button>)}
        </div>
      ))}
      <div className="flex flex-wrap items-center gap-2">
        {BUTTON_SIZES.map((s) => <Button key={s} size={s}>Size {s}</Button>)}
      </div>
    </div>
  ),
  input: () => (
    <div className="flex flex-col gap-3 max-w-md">
      {INPUT_SIZES.map((s) => <Input key={s} size={s} placeholder={`Size ${s}`} />)}
      <Input placeholder="Invalid" aria-invalid="true" />
      <Input placeholder="Disabled" disabled />
      <Textarea size="sm" placeholder="Notes, small" />
      <Textarea placeholder="Notes" />
    </div>
  ),
  switch: () => (
    <div className="flex flex-col gap-3">
      <Switch label="Autopilot" />
      <Switch label="Shields" defaultChecked />
      <Switch label="Small" size="sm" />
      <Switch label="Locked" disabled />
    </div>
  ),
  checkbox: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <Checkbox label="Accept the terms" />
        <Checkbox label="Remember me" defaultChecked />
        <Checkbox label="Select all" defaultChecked="indeterminate" />
        <Checkbox label="Locked" disabled />
      </div>
      <RadioGroup label="Plan" items={PLANS} defaultValue="monthly" name="plan" />
      <RadioGroup label="Size" items={SIZES_T} orientation="horizontal" name="size" />
    </div>
  ),
  tabs: () => <Tabs items={TABS.map((t) => ({ ...t, content: <p className="p-2">{t.text}</p> }))} />,
  dialog: () => (
    <div>
      <Dialog title="Delete this file?" description="It goes for good, with its history." portal={false} trigger={(props) => <Button {...props} variant="danger">Delete file</Button>}>
        {(close) => (
          <div className="flex justify-end gap-2">
            <Button look="outline" variant="ghost" onClick={close}>Cancel</Button>
            <Button variant="danger" onClick={close}>Delete</Button>
          </div>
        )}
      </Dialog>
    </div>
  ),
  menu: () => (
    <div>
      <Menu items={MENU} defaultPicked={MENU_PICKED} trigger={(props) => <Button {...props} look="outline" variant="ghost">Actions</Button>} />
    </div>
  ),
  select: () => (
    <div className="flex flex-col gap-4 max-w-md">
      <Select label="Plan" placeholder="Pick a plan" items={PLANS} name="plan" />
      <Select label="Size" items={SIZES_T} defaultValue="m" size="lg" />
    </div>
  ),
  badge: () => (
    <div className="flex flex-col gap-2">
      {BUTTON_LOOKS.map((look) => (
        <div key={look} className="flex flex-wrap gap-2">{BUTTON_VARIANTS.map((v) => <Badge key={v} look={look} variant={v}>{label(v)}</Badge>)}</div>
      ))}
    </div>
  ),
  alert: () => (
    <div className="flex flex-col gap-3 max-w-lg">
      <Alert variant="primary" title="Store is live" closable>Buyers can order from now on.</Alert>
      <Alert variant="pending" look="outline" title="8 orders waiting">Confirm them to start packing.</Alert>
      <Alert variant="danger" look="flat">Payments are off until the bank account is checked.</Alert>
      <Alert
        variant="danger"
        look="outline"
        icon={<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>}
        title="1 invoice is overdue: $214.92"
        actions={<><Button size="sm" variant="danger">Retry payment</Button><Button size="sm" look="outline" variant="secondary">Send card link</Button></>}
      >
        Their card was declined. Retry once they've topped up, or send a link to change card.
      </Alert>
    </div>
  ),
  "floating-panel": () => (
    <div>
      <FloatingPanel portal={false} title="Notes" description="Kept beside your work" defaultSize={{ width: 320, height: 240 }} trigger={(props) => <Button {...props} look="outline" variant="secondary">Open notes</Button>}>
        <p className="p-4 text-sm text-muted-foreground">Drag the header to move it, an edge to resize it.</p>
      </FloatingPanel>
    </div>
  ),
  timeline: () => (
    <div className="flex max-w-sm flex-col gap-8"><Timeline items={TIMELINE} /><Timeline items={TIMELINE} extra={(_, i) => (i === 1 ? <span className="rounded-item border border-border px-2 py-1 text-xs">receipt-0412.pdf</span> : null)} /></div>
  ),
  box: () => (
    <div className="flex flex-col gap-6 max-w-lg">
      <Box>Sales this month</Box>
      <Box raised="single">Orders today</Box>
      <Box raised="double">Customers</Box>
      <div className="flex h-10 items-center gap-4"><span>Left</span><Separator orientation="vertical" /><span>Right</span></div>
      <Separator />
    </div>
  ),
  breadcrumb: () => <div className="flex flex-col gap-4"><Breadcrumb items={CRUMBS} /><Breadcrumb items={LONG_CRUMBS} max={3} /></div>,
  avatar: () => (
    <div className="flex items-end gap-4">
      <Avatar src={PHOTO} alt="Rina Putri" fallback="RP" size="sm" />
      <Avatar src={PHOTO} alt="Rina Putri" fallback="RP" />
      <Avatar fallback="ML" size="lg" />
      <Avatar fallback="SL" bordered={false} />
    </div>
  ),
  field: () => (
    <div className="flex flex-col gap-5 max-w-md">
      <Field label="Email" htmlFor="f-email-react" description="Receipts go here."><Input id="f-email-react" placeholder="you@store.com" /></Field>
      <Field label="Phone" htmlFor="f-phone-react" error="Enter a phone number with its country code."><Input id="f-phone-react" aria-invalid="true" /></Field>
      <Field label="Country" htmlFor="f-country-react"><NativeSelect id="f-country-react" defaultValue="Malaysia"><option>Indonesia</option><option>Malaysia</option><option>Singapore</option></NativeSelect></Field>
      <Label htmlFor="f-email-react">A label on its own</Label>
    </div>
  ),
  progress: () => (
    <div className="flex flex-col gap-5 max-w-md">
      <Progress value={64} label="Upload" />
      <Progress value={30} max={40} label="Storage" />
      <div className="flex items-center gap-4"><ProgressCircle value={64} size="sm" label="Profile complete" /><ProgressCircle value={25} label="Storage used" /><ProgressCircle value={90} size="lg" label="Goal" /></div>
    </div>
  ),
  table: () => (
    <div className="flex flex-col gap-6">
      <Table columns={COLUMNS} rows={ORDERS} />
      <Table columns={COLUMNS} rows={ORDERS} variant="boxed" raised="single" />
    </div>
  ),
  accordion: () => (
    <div className="flex flex-col gap-6 max-w-lg">
      <Accordion items={FAQ.map((f) => ({ ...f, content: f.text }))} defaultValue={["shipping"]} />
      <Accordion items={FAQ.map((f) => ({ ...f, content: f.text }))} variant="boxed" multiple />
    </div>
  ),
  popover: () => (
    <div className="flex gap-3">
      <div>
        <Popover title="Share this store" description="Anyone with the link can see it." trigger={(props) => <Button {...props} look="outline" variant="ghost">Share</Button>}>
          {(close) => <Button size="sm" onClick={close}>Copy link</Button>}
        </Popover>
      </div>
      <div><Tooltip content="Saves without closing" trigger={(props) => <Button {...props}>Save</Button>} /></div>
    </div>
  ),
  sheet: () => (
    <div>
      <Sheet title="Filters" description="Narrow the orders down." portal={false} trigger={(props) => <Button {...props} look="outline" variant="ghost">Filters</Button>}>
        {(close) => <Button onClick={close}>Show 12 orders</Button>}
      </Sheet>
    </div>
  ),
  slider: () => (
    <div className="flex flex-col gap-6 max-w-md">
      <Slider label="Volume" defaultValue={40} name="volume" />
      <Slider label="Price" defaultValue={[20, 80]} />
      <Slider label="Locked" defaultValue={60} disabled />
    </div>
  ),
  pagination: () => <Pagination count={120} pageSize={10} />,
  "scroll-area": () => (
    <ScrollArea className="h-40 max-w-md rounded-box border border-border">
      <div className="flex flex-col">{ROWS.map((r) => <div key={r} className="px-4 py-2 border-b border-border">{r}</div>)}</div>
    </ScrollArea>
  ),
  toast: () => (
    <div>
      <Button onClick={() => toaster.create({ title: "Saved", description: "Your store is updated.", type: "success" })}>Notify</Button>
      <Button look="outline" variant="ghost" onClick={() => toaster.create({ title: "Rina Putri", description: "Can we move the tasting to Friday?", meta: { image: PHOTO }, action: { label: "Reply", onClick: () => {} } })}>Message</Button>
      <Toaster />
    </div>
  ),
  combobox: () => (
    <div className="flex flex-col gap-4 max-w-md">
      <Combobox label="City" placeholder="Search a city" items={CITIES} name="city" />
      <Combobox label="Warehouse" items={CITIES} defaultValue="bandung" size="lg" />
    </div>
  ),
  carousel: () => (
    <div className="flex flex-col gap-6 max-w-lg">
      <Carousel slides={SLIDES.map((t) => <div className={SLIDE_CLASS}>{t}</div>)} loop />
      <Carousel slides={SLIDES.map((t) => <div className={SLIDE_CLASS}>{t}</div>)} slidesPerPage={2} />
    </div>
  ),
  "date-picker": () => (
    <div className="flex flex-col gap-4 max-w-md">
      <DatePicker label="Delivery date" name="delivery_date" />
      <DatePicker label="Sale ends" defaultValue="2026-12-24" min="2026-12-10" locale="id-ID" size="lg" />
      <DatePicker label="Period" range defaultValue="2026-12-08/2026-12-14" name="period" />
    </div>
  ),
  chart: () => (
    <div className="grid gap-10">
      <Chart type="area" labels={MONTHS} series={SALES} prefix="$" />
      <Chart type="bar" labels={MONTHS} series={BY_CHANNEL} stacked height={220} />
      <Chart type="doughnut" {...SHARE} center="1,304" centerLabel="orders" className="max-w-xs" />
      <Chart type="area" labels={MONTHS} series={SALES.slice(0, 1)} axes={false} legend={false} height={80} />
      <Chart type="doughnut" {...GAUGE} half height={140} className="max-w-xs" />
      <Chart type="radar" labels={SKILLS} series={SKILL_SERIES} height={240} />
    </div>
  ),
  map: () => <MapView markers={STORES} />,
  command: () => <div><Command items={COMMANDS} filters limit={2} portal={false} /></div>,
  illustration: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-3">
        {DISHES.map((d) => <Illustration key={d} name={d} />)}
      </div>
      <div className="flex items-end gap-4">
        <Illustration name="burger" size="sm" />
        <Illustration name="burger" />
        <Illustration name="burger" size="lg" />
        <Illustration name="burger" size="xl" />
      </div>
    </div>
  ),
  "elastic-slider": () => {
    const [volume, setVolume] = useState(VOLUME);
    return <ElasticSlider label="Volume" value={volume} onValueChange={setVolume} suffix="%" />;
  },
  "range-histogram": () => {
    const [range, setRange] = useState(RATE_RANGE);
    return <RangeHistogram label="Nightly rate" bars={RATE_BARS} min={0} max={300} step={5} prefix="$" value={range} onValueChange={setRange} />;
  },
  "image-compare": () => <ImageCompare className={COMPARE_CLASS} before={COMPARE_BEFORE} after={COMPARE_AFTER} />,
  "activity-heatmap": () => <ActivityHeatmap label="Orders" unit="orders" days={HEATMAP_DAYS} end={HEATMAP_END} />,
  calendar: () => <Calendar label="Events" events={CALENDAR_EVENTS} today={CALENDAR_TODAY} />,
  "hold-to-confirm": () => <HoldToConfirm label="Hold to delete" doneLabel="Deleted" />,
  "animated-number": () => {
    const [count, setCount] = useState(COUNT_START);
    const [i, setI] = useState(0);
    return (
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <Button look="outline" size="sm" aria-label="One less" onClick={() => setCount((c) => c - 1)}>−</Button>
          <AnimatedNumber value={count} className={COUNT_CLASS} />
          <Button look="outline" size="sm" aria-label="One more" onClick={() => setCount((c) => c + 1)}>+</Button>
        </div>
        <div className="flex items-center gap-3">
          <AnimatedNumber value={TOTALS[i]} format={USD} className={TOTAL_CLASS} />
          <Button look="flat" size="sm" onClick={() => setI((n) => (n + 1) % TOTALS.length)}>Next total</Button>
        </div>
      </div>
    );
  },
  "file-icon": () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end gap-5">
        {FILES.map((f) => <FileIcon key={f} name={f} />)}
        <FileIcon src={PHOTO} name="avatar.svg" />
        <FileIcon folder />
      </div>
      <div className="flex items-end gap-5">
        <FileIcon name="a.pdf" size="sm" />
        <FileIcon name="a.pdf" />
        <FileIcon name="a.pdf" size="lg" />
        <FileIcon folder size="lg" />
      </div>
    </div>
  ),
};

/** One demo into `el`; returns what takes it out again. */
export function mountReactDemo(name: string, el: HTMLElement) {
  const root = createRoot(el);
  const Demo = demos[name] ?? BLOCKS[name];
  root.render(<Suspense fallback={null}><Demo /></Suspense>);
  return () => root.unmount();
}

export function mountReact() {
  for (const [name, Demo] of Object.entries(demos)) createRoot(document.getElementById(`${name}-react`)!).render(<Suspense fallback={null}><Demo /></Suspense>);
}
