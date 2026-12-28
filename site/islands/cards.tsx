// A small live preview of each component for its card on the home page: the real
// component, cut down to what a card has room for.
import { lazy, Suspense, useEffect, useState, type JSX } from "react";
import { Button } from "../../registry/react/button";
import { Input, Textarea } from "../../registry/react/input";
import { Switch } from "../../registry/react/switch";
import { PinInput } from "../../registry/react/pin-input";
import { Rating } from "../../registry/react/rating";
import { TagsInput } from "../../registry/react/tags-input";
import { NumberInput } from "../../registry/react/number-input";
import { FileUpload } from "../../registry/react/file-upload";
import { ToggleGroup } from "../../registry/react/toggle-group";
import { Steps } from "../../registry/react/steps";
import { HoverCard } from "../../registry/react/hover-card";
import { Checkbox } from "../../registry/react/checkbox";
import { RadioGroup } from "../../registry/react/radio-group";
import { Tabs } from "../../registry/react/tabs";
import { Dialog } from "../../registry/react/dialog";
import { Menu } from "../../registry/react/menu";
import { ContextMenu } from "../../registry/react/context-menu";
import { Menubar } from "../../registry/react/menubar";
import { Splitter } from "../../registry/react/splitter";
import { Skeleton } from "../../registry/react/skeleton";
import { Select } from "../../registry/react/select";
import { Badge } from "../../registry/react/badge";
import { Alert } from "../../registry/react/alert";
import { Box } from "../../registry/react/box";
import { Separator } from "../../registry/react/separator";
import { Breadcrumb } from "../../registry/react/breadcrumb";
import { Command } from "../../registry/react/command";
import { Avatar } from "../../registry/react/avatar";
import { Field } from "../../registry/react/field";
import { NativeSelect } from "../../registry/react/native-select";
import { Progress, ProgressCircle } from "../../registry/react/progress";
import { Table } from "../../registry/react/table";
import { Accordion } from "../../registry/react/accordion";
import { Popover } from "../../registry/react/popover";
import { Tooltip } from "../../registry/react/tooltip";
import { Sheet } from "../../registry/react/sheet";
import { Slider } from "../../registry/react/slider";
import { ElasticSlider } from "../../registry/react/elastic-slider";
import { RangeHistogram } from "../../registry/react/range-histogram";
import { ImageCompare } from "../../registry/react/image-compare";
import { ActivityHeatmap } from "../../registry/react/activity-heatmap";
import { Calendar } from "../../registry/react/calendar";
import { HoldToConfirm } from "../../registry/react/hold-to-confirm";
import { Pagination } from "../../registry/react/pagination";
import { ScrollArea } from "../../registry/react/scroll-area";
import { Toaster, toaster } from "../../registry/react/toast";
import { Combobox } from "../../registry/react/combobox";
import { Carousel } from "../../registry/react/carousel";
import { DatePicker } from "../../registry/react/date-picker";
import { FileIcon } from "../../registry/react/file-icon";
import { AnimatedNumber } from "../../registry/react/animated-number";
import { Illustration } from "../../registry/react/illustration";
import { Timeline } from "../../registry/react/timeline";
import { FloatingPanel } from "../../registry/react/floating-panel";
import { CONTEXT_MENU, MENUBAR, MENUBAR_CHECKED, MENUBAR_PICKED, MENU_PICKED, PLANS, MENU, CRUMBS, COMMANDS, PHOTO, CITIES, ROWS, MONTHS, SALES, STORES, TIMELINE, TOTALS, USD, VOLUME, RATE_BARS, RATE_RANGE, COMPARE_BEFORE, COMPARE_AFTER, HEATMAP_DAYS, HEATMAP_END, CALENDAR_EVENTS, CALENDAR_TODAY } from "../../playground/components";

const ORDERS = [
  { id: "#1304", buyer: "Marcus Hale", total: "$73.90" },
  { id: "#1303", buyer: "Rina Putri", total: "$48.90" },
];
const narrow = "w-full max-w-64";

// Chart.js and MapLibre load only for their two cards, when those are scrolled to; until then
// the cards keep the HTML they were built with.
const Chart = lazy(() => import("../../registry/react/chart").then((m) => ({ default: m.Chart })));
const MapView = lazy(() => import("../../registry/react/map").then((m) => ({ default: m.MapView })));

export const CARDS: Record<string, () => JSX.Element> = {
  "pin-input": () => <PinInput label="Sign-in code" defaultValue="48" />,
  rating: () => <Rating label="How was your order?" defaultValue={4} />,
  "tags-input": () => <TagsInput className="w-full" label="Labels" defaultValue={["Design", "Billing"]} placeholder="Add a label" />,
  "number-input": () => <NumberInput className="w-40" label="Seats" defaultValue={5} min={1} max={20} />,
  "file-upload": () => <FileUpload className="w-full" accept={["image/*", "application/pdf"]} maxFiles={5} hint="Pictures or PDFs, up to 5" />,
  "toggle-group": () => (
    <ToggleGroup aria-label="View" items={[{ value: "list", label: "List" }, { value: "board", label: "Board" }, { value: "calendar", label: "Calendar" }]} defaultValue={["board"]} />
  ),
  steps: () => <Steps className="w-full" steps={[{ title: "Business" }, { title: "Payments" }, { title: "Go live" }]} defaultStep={1} />,
  "hover-card": () => (
    <HoverCard trigger={(props) => <a {...props} href="#amara" className="text-sm font-medium underline underline-offset-4">Amara Nwosu</a>}>
      <p className="text-sm font-medium">Amara Nwosu</p>
      <p className="mt-1 text-[13px] text-muted-foreground">Head of finance, Lagos. Approves refunds over $500.</p>
    </HoverCard>
  ),
  button: () => (
    <div className="flex flex-wrap justify-center gap-2">
      <Button>Save</Button>
      <Button look="outline" variant="ghost">Cancel</Button>
      <Button variant="success" look="flat">Publish</Button>
    </div>
  ),
  menu: () => <Menu items={MENU} defaultPicked={MENU_PICKED} trigger={(props) => <Button {...props} look="outline" variant="ghost">Actions</Button>} />,
  "context-menu": () => <ContextMenu items={CONTEXT_MENU} trigger={(props) => <div {...props} className={`${props.className} flex h-24 w-full max-w-64 items-center justify-center rounded-box border border-dashed border-border text-muted-foreground`}>Right click here</div>} />,
  menubar: () => <Menubar menus={MENUBAR} defaultChecked={MENUBAR_CHECKED} defaultPicked={MENUBAR_PICKED} />,
  splitter: () => <Splitter grip className="h-28 w-full max-w-72 rounded-box border border-border" panels={[{ id: "list", size: 40, minSize: 25, className: "flex items-center justify-center text-muted-foreground", content: "Orders" }, { id: "detail", className: "flex items-center justify-center text-muted-foreground", content: "#1304" }]} />,
  skeleton: () => (
    <div className="flex items-center gap-3" aria-busy="true" aria-label="Loading">
      <Skeleton circle className="size-10" />
      <div className="flex flex-col gap-2"><Skeleton className="h-4 w-40" /><Skeleton className="h-4 w-24" /></div>
    </div>
  ),
  pagination: () => <Pagination count={50} pageSize={10} />,
  breadcrumb: () => <Breadcrumb items={CRUMBS} />,
  command: () => <Command items={COMMANDS} shortcut={false} />,
  input: () => <Input className={narrow} placeholder="Store name" />,
  textarea: () => <Textarea className={narrow} placeholder="A note for the buyer" />,
  field: () => (
    <Field className={narrow} label="Email" htmlFor="card-email" description="Receipts go here.">
      <Input id="card-email" placeholder="you@store.com" />
    </Field>
  ),
  select: () => <Select className={narrow} placeholder="Pick a plan" items={PLANS} />,
  "native-select": () => (
    <NativeSelect className={narrow} defaultValue="Indonesia" aria-label="Country">
      <option>Indonesia</option>
      <option>Malaysia</option>
      <option>Singapore</option>
    </NativeSelect>
  ),
  combobox: () => <Combobox className={narrow} placeholder="Search a city" items={CITIES} />,
  checkbox: () => (
    <div className="flex flex-col gap-3">
      <Checkbox label="Accept the terms" defaultChecked />
      <Checkbox label="Send me news" />
    </div>
  ),
  "radio-group": () => <RadioGroup label="Billing" items={PLANS} defaultValue="yearly" />,
  switch: () => (
    <div className="flex flex-col gap-3">
      <Switch label="Accept orders" defaultChecked />
      <Switch label="Holiday mode" />
    </div>
  ),
  slider: () => <Slider className={narrow} label="Price" defaultValue={[20, 70]} />,
  "date-picker": () => <DatePicker className={narrow} defaultValue="2026-12-24" />,
  dialog: () => (
    <Dialog title="Delete this file?" description="It goes for good, with its history." trigger={(props) => <Button {...props} variant="danger">Delete file</Button>}>
      {(close) => (
        <div className="flex justify-end gap-2">
          <Button look="outline" variant="ghost" onClick={close}>Cancel</Button>
          <Button variant="danger" onClick={close}>Delete</Button>
        </div>
      )}
    </Dialog>
  ),
  sheet: () => (
    <Sheet title="Filters" description="Narrow the orders down." trigger={(props) => <Button {...props} look="outline" variant="ghost">Filters</Button>}>
      {(close) => <Button onClick={close}>Show 12 orders</Button>}
    </Sheet>
  ),
  popover: () => (
    <Popover title="Share this store" description="Anyone with the link can see it." trigger={(props) => <Button {...props} look="outline" variant="ghost">Share</Button>}>
      {(close) => <Button size="sm" onClick={close}>Copy link</Button>}
    </Popover>
  ),
  tooltip: () => <Tooltip content="Saves without closing" trigger={(props) => <Button {...props}>Hover me</Button>} />,
  toast: () => <Button onClick={() => toaster.create({ title: "Saved", description: "Your store is updated.", type: "success" })}>Show a toast</Button>,
  box: () => <Box raised="double" className="w-full max-w-60 text-center">Orders today</Box>,
  separator: () => (
    <div className="flex w-full max-w-60 flex-col gap-3">
      <span>Sales</span>
      <Separator />
      <div className="flex h-5 items-center gap-3"><span>Today</span><Separator orientation="vertical" /><span>This week</span></div>
    </div>
  ),
  tabs: () => (
    <Tabs
      className="w-full max-w-72"
      items={[
        { value: "overview", label: "Overview", content: <p className="p-2 text-muted-foreground">Sales are up 12%.</p> },
        { value: "orders", label: "Orders", content: <p className="p-2 text-muted-foreground">1,304 orders.</p> },
      ]}
    />
  ),
  accordion: () => (
    <Accordion
      className="w-full max-w-72"
      defaultValue={["shipping"]}
      items={[
        { value: "shipping", title: "How long is shipping?", content: "Two to four days." },
        { value: "returns", title: "Can I return it?", content: "Within 14 days." },
      ]}
    />
  ),
  table: () => <Table className="w-full max-w-80" columns={[{ key: "id", label: "Order" }, { key: "buyer", label: "Buyer" }, { key: "total", label: "Total", align: "end" }]} rows={ORDERS} />,
  avatar: () => (
    <div className="flex items-end gap-3">
      <Avatar src={PHOTO} alt="Rina Putri" fallback="RP" size="sm" />
      <Avatar src={PHOTO} alt="Rina Putri" fallback="RP" />
      <Avatar fallback="ML" size="lg" />
    </div>
  ),
  badge: () => (
    <div className="flex flex-wrap justify-center gap-2">
      <Badge variant="success" look="outline">Paid</Badge>
      <Badge variant="pending" look="outline">Waiting</Badge>
      <Badge variant="danger" look="outline">Refunded</Badge>
    </div>
  ),
  alert: () => <Alert className="w-full max-w-72" variant="pending" look="outline" title="8 orders waiting">Confirm them to start packing.</Alert>,
  // Progress has two cards on the home page (see SPLIT there): the bar, and the ring.
  progress: () => <Progress className="w-full max-w-64" value={64} label="Upload" />,
  "progress-circle": () => <ProgressCircle value={64} />,
  timeline: () => <Timeline className="w-full max-w-64" items={TIMELINE.slice(0, 2)} />,
  "floating-panel": () => (
    <FloatingPanel title="Notes" description="Kept beside your work" defaultSize={{ width: 320, height: 220 }} trigger={(props) => <Button {...props} look="outline" variant="ghost">Open notes</Button>}>
      <p className="p-4 text-sm text-muted-foreground">Drag the header to move it, an edge to resize it.</p>
    </FloatingPanel>
  ),
  "scroll-area": () => (
    <ScrollArea className="h-32 w-full max-w-60 rounded-box border border-border">
      <div className="flex flex-col">{ROWS.map((r) => <div key={r} className="border-b border-border px-3 py-1.5">{r}</div>)}</div>
    </ScrollArea>
  ),
  illustration: () => (
    <div className="flex items-center gap-2">
      <Illustration name="burger" />
      <Illustration name="latte" />
      <Illustration name="donut" />
    </div>
  ),
  "animated-number": () => <RollingTotal />,
  "elastic-slider": () => <ElasticSlider className="w-full" label="Volume" value={VOLUME} suffix="%" />,
  "range-histogram": () => <RangeHistogram className="w-full" label="Nightly rate" bars={RATE_BARS} min={0} max={300} step={5} prefix="$" value={RATE_RANGE} />,
  "image-compare": () => <ImageCompare className="aspect-[16/10] w-full" before={COMPARE_BEFORE} after={COMPARE_AFTER} />,
  "activity-heatmap": () => <ActivityHeatmap label="Orders" unit="orders" days={HEATMAP_DAYS} end={HEATMAP_END} weeks={16} />,
  calendar: () => <Calendar label="Events" events={CALENDAR_EVENTS} today={CALENDAR_TODAY} maxEvents={2} />,
  "hold-to-confirm": () => <HoldToConfirm label="Hold to delete" doneLabel="Deleted" />,
  "file-icon": () => (
    <div className="flex items-end gap-4">
      <FileIcon name="report.pdf" />
      <FileIcon name="orders.xlsx" />
      <FileIcon name="photos.zip" />
      <FileIcon folder />
    </div>
  ),
  chart: () => <Chart className="w-full" type="area" labels={MONTHS} series={SALES} prefix="$" height={130} legend={false} />,
  map: () => <MapView className="h-40" markers={STORES} />,
  carousel: () => (
    <Carousel
      className="w-full max-w-64"
      loop
      slides={["Spring sale", "New arrivals", "Free shipping"].map((t) => <div className="flex h-20 items-center justify-center bg-muted font-medium">{t}</div>)}
    />
  ),
};

/** Animated Number's card: the day's total, rolling on to the next every few seconds. */
function RollingTotal() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % TOTALS.length), 2400);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="text-xs text-muted-foreground">Sales today</span>
      <AnimatedNumber value={TOTALS[i]} format={USD} className="text-3xl font-semibold tracking-tight" />
    </div>
  );
}

/** One card's preview. The Toaster rides along with the toast card only. */
export default function CardPreview({ name }: { name: string }) {
  const Preview = CARDS[name];
  // A component without a card yet draws nothing here, rather than failing the whole page.
  if (!Preview) return null;
  return (
    <Suspense fallback={null}>
      <Preview />
      {name === "toast" && <Toaster />}
    </Suspense>
  );
}
