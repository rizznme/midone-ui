// Every component the CLI can add: what it is, its files in each stack, and how it is
// used. scripts/build-registry.mjs packs this (with the files) into cli/registry/, and
// the CLI writes the usage lines into MIDONE.md for whoever builds on it next. `uses` (optional)
// names the components one is built from; adding it adds them too, like a block's.

/** Files every React, Vue and Svelte component needs: cn() for classes, and the page's writing
 *  direction (dir.ts), which every zag machine takes so right-to-left pages work. */
export const shared = { react: ["cn.ts", "dir.ts"], vue: ["cn.ts", "dir.ts"], svelte: ["cn.ts", "dir.ts"], vanilla: [] };

export const components = {
  chart: {
    description: "line, area, bar and doughnut charts in the theme's colors, with a legend; they follow dark mode and color themes",
    files: { react: ["chart.tsx", "chart-core.ts"], vue: ["Chart.vue", "chart-core.ts"], svelte: ["Chart.svelte", "chart-core.ts"], vanilla: ["chart.js", "chart-core.js", "chart.html"] },
    usage: {
      react: `<Chart type="area" labels={months} series={[{ label: "Sales", data: sales }, { label: "Last year", data: before, color: "secondary", dashed: true }]} prefix="$" />`,
      vue: `<Chart type="area" :labels="months" :series="[{ label: 'Sales', data: sales }]" prefix="$" />`,
      svelte: `<Chart type="area" labels={months} series={[{ label: "Sales", data: sales }]} prefix="$" />`,
      vanilla: `Copy from chart.html, data in data-labels and data-series (JSON), then initChart(el).`,
    },
  },
  map: {
    description: "a map with free tiles (no key), zoom buttons and markers that open a card; dark with dark mode",
    files: { react: ["map.tsx", "map-core.ts"], vue: ["MapView.vue", "map-core.ts"], svelte: ["MapView.svelte", "map-core.ts"], vanilla: ["map.js", "map-core.js", "map.html"] },
    usage: {
      react: `<MapView markers={[{ lng: 106.82, lat: -6.19, title: "Jakarta store", description: "Open 9 to 21" }]} className="h-96" />`,
      vue: `<MapView :markers="[{ lng: 106.82, lat: -6.19, title: 'Jakarta store' }]" class="h-96" />`,
      svelte: `<MapView markers={[{ lng: 106.82, lat: -6.19, title: "Jakarta store" }]} class="h-96" />`,
      vanilla: `Copy from map.html, markers in data-markers (JSON), then initMap(el).`,
    },
  },
  "file-icon": {
    description: "a file's icon: a sheet with a tag in its kind's color (pdf, doc, sheet, slide, archive), a picture's thumbnail, or a folder",
    files: { react: ["file-icon.tsx", "file-icon-core.ts"], vue: ["FileIcon.vue", "file-icon-core.ts"], svelte: ["FileIcon.svelte", "file-icon-core.ts"], vanilla: ["file-icon.js", "file-icon-core.js", "file-icon.html"] },
    usage: {
      react: `<FileIcon name="report.pdf" />   <FileIcon folder />   <FileIcon src={photo.url} size="lg" />`,
      vue: `<FileIcon name="report.pdf" />   <FileIcon folder />   <FileIcon :src="photo.url" size="lg" />`,
      svelte: `<FileIcon name="report.pdf" />   <FileIcon folder />   <FileIcon src={photo.url} size="lg" />`,
      vanilla: `Copy from file-icon.html; files take data-name and initFileIcon(el).`,
    },
  },
  illustration: {
    description: "a dish or drink drawn in the Midone style on a tinted tile, in place of a product photo: burger, latte, fries, pasta, donut, milkshake, sandwich, curry, wings, hotdog, cupcake, lemonade, coldbrew, noodles, salad, tea",
    files: { react: ["illustration.tsx", "illustration-core.ts"], vue: ["Illustration.vue", "illustration-core.ts"], svelte: ["Illustration.svelte", "illustration-core.ts"], vanilla: ["illustration.js", "illustration-core.js", "illustration.html"] },
    usage: {
      react: `<Illustration name="burger" />   <Illustration name="latte" size="xl" />`,
      vue: `<Illustration name="burger" />   <Illustration name="latte" size="xl" />`,
      svelte: `<Illustration name="burger" />   <Illustration name="latte" size="xl" />`,
      vanilla: `Copy from illustration.html, set data-name, then initIllustration(el).`,
    },
  },
  "animated-number": {
    description: "a number whose digits roll to their new value when it changes, the lowest place first, formatted by Intl.NumberFormat (currency, percent, compact); still for screen readers and with reduced motion",
    files: { react: ["animated-number.tsx", "animated-number-core.ts"], vue: ["AnimatedNumber.vue", "animated-number-core.ts"], svelte: ["AnimatedNumber.svelte", "animated-number-core.ts"], vanilla: ["animated-number.js", "animated-number-core.js", "animated-number.html"] },
    usage: {
      react: `<AnimatedNumber value={orders} />   <AnimatedNumber value={total} format={{ style: "currency", currency: "USD" }} />`,
      vue: `<AnimatedNumber :value="orders" />   <AnimatedNumber :value="total" :format="{ style: 'currency', currency: 'USD' }" />`,
      svelte: `<AnimatedNumber value={orders} />   <AnimatedNumber value={total} format={{ style: "currency", currency: "USD" }} />`,
      vanilla: `Copy from animated-number.html, then const n = initAnimatedNumber(el); n.update(42).`,
    },
  },
  "elastic-slider": {
    description: "one value on a track that stretches like rubber past its ends and springs back, with a tag over the thumb that sways as it is dragged; keys and screen readers as a slider",
    files: { react: ["elastic-slider.tsx", "elastic-slider-core.ts"], vue: ["ElasticSlider.vue", "elastic-slider-core.ts"], svelte: ["ElasticSlider.svelte", "elastic-slider-core.ts"], vanilla: ["elastic-slider.js", "elastic-slider-core.js", "elastic-slider.html"] },
    usage: {
      react: `<ElasticSlider label="Volume" value={volume} onValueChange={setVolume} suffix="%" />`,
      vue: `<ElasticSlider v-model="volume" label="Volume" suffix="%" />`,
      svelte: `<ElasticSlider bind:value={volume} label="Volume" suffix="%" />`,
      vanilla: `Copy from elastic-slider.html, then initElasticSlider(el, { onValueChange }).`,
    },
  },
  "image-compare": {
    description: "two pictures of the same thing, before and after, one over the other, with a handle that slides the line between them; leans once to say it moves",
    files: { react: ["image-compare.tsx", "image-compare-core.ts"], vue: ["ImageCompare.vue", "image-compare-core.ts"], svelte: ["ImageCompare.svelte", "image-compare-core.ts"], vanilla: ["image-compare.js", "image-compare-core.js", "image-compare.html"] },
    usage: {
      react: `<ImageCompare className="aspect-[4/3]" before={{ src: before, alt: "The kitchen before" }} after={{ src: after, alt: "The kitchen after" }} />`,
      vue: `<ImageCompare class="aspect-[4/3]" :before="{ src: before, alt: 'The kitchen before' }" :after="{ src: after, alt: 'The kitchen after' }" />`,
      svelte: `<ImageCompare class="aspect-[4/3]" before={{ src: before, alt: "The kitchen before" }} after={{ src: after, alt: "The kitchen after" }} />`,
      vanilla: `Copy from image-compare.html (data-before, data-after and their -alt), then initImageCompare(el).`,
    },
  },
  "range-histogram": {
    description: "a range picked with two thumbs over a histogram of how the values spread, the bars inside the range lit; the bars grow in the first time it shows",
    files: { react: ["range-histogram.tsx", "range-histogram-core.ts"], vue: ["RangeHistogram.vue", "range-histogram-core.ts"], svelte: ["RangeHistogram.svelte", "range-histogram-core.ts"], vanilla: ["range-histogram.js", "range-histogram-core.js", "range-histogram.html"] },
    usage: {
      react: `<RangeHistogram label="Nightly rate" bars={counts} min={0} max={300} step={5} prefix="$" value={range} onValueChange={setRange} />`,
      vue: `<RangeHistogram v-model="range" label="Nightly rate" :bars="counts" :min="0" :max="300" :step="5" prefix="$" />`,
      svelte: `<RangeHistogram bind:value={range} label="Nightly rate" bars={counts} min={0} max={300} step={5} prefix="$" />`,
      vanilla: `Copy from range-histogram.html (data-bars as JSON), then initRangeHistogram(el, { onValueChange }).`,
    },
  },
  "activity-heatmap": {
    description: "a square a day and a column a week, darker the busier the day, with the count on hover or with the arrow keys; the columns come in from the left",
    files: { react: ["activity-heatmap.tsx", "activity-heatmap-core.ts"], vue: ["ActivityHeatmap.vue", "activity-heatmap-core.ts"], svelte: ["ActivityHeatmap.svelte", "activity-heatmap-core.ts"], vanilla: ["activity-heatmap.js", "activity-heatmap-core.js", "activity-heatmap.html"] },
    usage: {
      react: `<ActivityHeatmap label="Orders" unit="orders" days={days} />`,
      vue: `<ActivityHeatmap label="Orders" unit="orders" :days="days" />`,
      svelte: `<ActivityHeatmap label="Orders" unit="orders" {days} />`,
      vanilla: `Copy from activity-heatmap.html (data-days as JSON), then initActivityHeatmap(el).`,
    },
  },
  calendar: {
    description: "a month of events, or the same month as a list: several-day events as one bar, \"+2 more\" when a day is full, drag an event to another day or drop something from outside on one; arrows move the day",
    files: { react: ["calendar.tsx", "calendar-core.ts"], vue: ["Calendar.vue", "calendar-core.ts"], svelte: ["Calendar.svelte", "calendar-core.ts"], vanilla: ["calendar.js", "calendar-core.js", "calendar.html"] },
    usage: {
      react: `<Calendar events={events} editable onEventChange={move} onEventClick={open} />`,
      vue: `<Calendar v-model:month="month" :events="events" editable @event-change="move" @event-click="open" />`,
      svelte: `<Calendar bind:month {events} editable onEventChange={move} onEventClick={open} />`,
      vanilla: `Copy from calendar.html (data-events as JSON), then initCalendar(el, { onEventClick, onEventChange }).`,
    },
  },
  "hold-to-confirm": {
    description: "a button that only acts once it has been held until it fills (pointer, Space or Enter), for what can't be undone; let go early and it drains back",
    files: { react: ["hold-to-confirm.tsx", "hold-to-confirm-core.ts"], vue: ["HoldToConfirm.vue", "hold-to-confirm-core.ts"], svelte: ["HoldToConfirm.svelte", "hold-to-confirm-core.ts"], vanilla: ["hold-to-confirm.js", "hold-to-confirm-core.js", "hold-to-confirm.html"] },
    usage: {
      react: `<HoldToConfirm label="Hold to delete" doneLabel="Deleted" onConfirm={deleteProject} />`,
      vue: `<HoldToConfirm label="Hold to delete" done-label="Deleted" @confirm="deleteProject" />`,
      svelte: `<HoldToConfirm label="Hold to delete" doneLabel="Deleted" onConfirm={deleteProject} />`,
      vanilla: `Copy from hold-to-confirm.html, then initHoldToConfirm(el, { onConfirm }).`,
    },
  },
  command: {
    description: "a search pill that opens a palette (also with ⌘K): type to find pages or actions in groups, pick with the arrow keys and Enter",
    files: { react: ["command.tsx", "command-core.ts"], vue: ["Command.vue", "command-core.ts"], svelte: ["Command.svelte", "command-core.ts"], vanilla: ["command.js", "command-core.js", "command.html"] },
    usage: {
      react: `<Command items={[{ value: "/orders", label: "Orders", group: "Pages", hint: "/orders" }]} onSelect={(to) => router.push(to)} />`,
      vue: `<Command :items="[{ value: '/orders', label: 'Orders', group: 'Pages' }]" @select="(to) => router.push(to)" />`,
      svelte: `<Command items={[{ value: "/orders", label: "Orders", group: "Pages" }]} onSelect={(to) => goto(to)} />`,
      vanilla: `Copy from command.html, then initCommand(el, { onSelect: (value) => ... }).`,
    },
  },
  "date-picker": {
    description: "a date field that opens a calendar; days, months and years, dates in and out as 2026-12-24; with range, a start and an end in one field (2026-12-01/2026-12-07)",
    files: { react: ["date-picker.tsx"], vue: ["DatePicker.vue"], svelte: ["DatePicker.svelte"], vanilla: ["date-picker.js", "date-picker.html"] },
    usage: {
      react: `<DatePicker label="Delivery date" value={date} onValueChange={setDate} min="2026-12-01" locale="id-ID" name="delivery_date" />`,
      vue: `<DatePicker v-model="date" label="Delivery date" min="2026-12-01" locale="id-ID" name="delivery_date" />`,
      svelte: `<DatePicker bind:value={date} label="Delivery date" min="2026-12-01" locale="id-ID" name="delivery_date" />`,
      vanilla: `Copy from date-picker.html, then initDatePicker(el); data-default-value, data-min, data-max, data-locale on the root.`,
    },
  },
  combobox: {
    description: "a field that narrows a list as you type, then picks one; Select for long lists",
    files: { react: ["combobox.tsx"], vue: ["Combobox.vue"], svelte: ["Combobox.svelte"], vanilla: ["combobox.js", "combobox.html"] },
    usage: {
      react: `<Combobox label="City" placeholder="Search a city" items={cities} onValueChange={setCity} name="city" />`,
      vue: `<Combobox v-model="city" label="City" placeholder="Search a city" :items="cities" name="city" />`,
      svelte: `<Combobox bind:value={city} label="City" placeholder="Search a city" items={cities} name="city" />`,
      vanilla: `Copy from combobox.html (one item per option, with data-value), then initCombobox(el).`,
    },
  },
  carousel: {
    description: "slides moved through with arrows, swipes or the pills under them",
    files: { react: ["carousel.tsx"], vue: ["Carousel.vue"], svelte: ["Carousel.svelte"], vanilla: ["carousel.js", "carousel.html"] },
    usage: {
      react: `<Carousel slides={banners.map((b) => <img src={b.src} alt={b.alt} />)} loop />`,
      vue: `<Carousel :count="banners.length" loop><template #slide="{ index }"><img :src="banners[index].src" alt="" /></template></Carousel>`,
      svelte: `<Carousel count={banners.length} loop>{#snippet slide(index)}<img src={banners[index].src} alt="" />{/snippet}</Carousel>`,
      vanilla: `Copy from carousel.html (one item per slide), then initCarousel(el); data-loop, data-slides-per-page on the root.`,
    },
  },
  slider: {
    description: "drag a thumb along a track; two thumbs for a range",
    files: { react: ["slider.tsx"], vue: ["Slider.vue"], svelte: ["Slider.svelte"], vanilla: ["slider.js", "slider.html"] },
    usage: {
      react: `<Slider label="Volume" value={volume} onValueChange={setVolume} />   <Slider label="Price" defaultValue={[20, 80]} />`,
      vue: `<Slider v-model="volume" label="Volume" />   <Slider :default-value="[20, 80]" label="Price" />`,
      svelte: `<Slider bind:value={volume} label="Volume" />   <Slider defaultValue={[20, 80]} label="Price" />`,
      vanilla: `Copy from slider.html (one thumb per value), then initSlider(el).`,
    },
  },
  pagination: {
    description: "pages of a long list, previous and next, with the current page raised",
    files: { react: ["pagination.tsx"], vue: ["Pagination.vue"], svelte: ["Pagination.svelte"], vanilla: ["pagination.js", "pagination.html"] },
    usage: {
      react: `<Pagination count={orders.total} pageSize={10} page={page} onPageChange={setPage} />`,
      vue: `<Pagination v-model:page="page" :count="orders.total" :page-size="10" />`,
      svelte: `<Pagination bind:page count={orders.total} pageSize={10} />`,
      vanilla: `Put the <nav> from pagination.html, then initPagination(el, { onPageChange }).`,
    },
  },
  "scroll-area": {
    description: "content that scrolls inside a set height, with thin bars that show while scrolling",
    files: { react: ["scroll-area.tsx"], vue: ["ScrollArea.vue"], svelte: ["ScrollArea.svelte"], vanilla: ["scroll-area.js", "scroll-area.html"] },
    usage: { react: `<ScrollArea className="h-72">{list}</ScrollArea>`, vue: `<ScrollArea class="h-72">...</ScrollArea>`, svelte: `<ScrollArea class="h-72">...</ScrollArea>`, vanilla: `Copy from scroll-area.html, then initScrollArea(el).` },
  },
  toast: {
    description: "short notices that stack in a corner and leave on their own; a dot shows the kind (success, error, warning, info, loading), or a picture (an app's icon) in its place, with an action under the text; createToaster gives a second corner",
    files: { react: ["toast.tsx"], vue: ["toaster.ts", "Toaster.vue", "ToastItem.vue"], svelte: ["toaster.ts", "Toaster.svelte", "ToastItem.svelte"], vanilla: ["toast.js", "toast.html"] },
    usage: {
      react: `<Toaster /> once near the root; then toaster.create({ title: "Saved", description: "Your store is updated.", type: "success" }); a picture and an action: toaster.create({ title: "New message", meta: { image: avatar }, action: { label: "Reply", onClick: reply } })`,
      vue: `<Toaster /> once near the root; then toaster.create({ title: "Saved", type: "success" }) with toaster from "./toaster"`,
      svelte: `<Toaster /> once near the root; then toaster.create({ title: "Saved", type: "success" }) with toaster from "./toaster"`,
      vanilla: `Put the element from toast.html once, initToaster(el), then toaster.create({ title, type }).`,
    },
  },
  splitter: {
    description: "panels side by side or stacked, the line between them dragged (or moved with the arrow keys) to resize them; sizes in percent, px or rem, with a least and a most",
    files: { react: ["splitter.tsx"], vue: ["Splitter.vue"], svelte: ["Splitter.svelte"], vanilla: ["splitter.js", "splitter.html"] },
    usage: {
      react: `<Splitter grip panels={[{ id: "list", size: 30, minSize: 20, content: <List /> }, { id: "detail", content: <Detail /> }]} />`,
      vue: `<Splitter grip :panels="[{ id: 'list', size: 30, minSize: 20 }, { id: 'detail' }]"><template #list>...</template><template #detail>...</template></Splitter>`,
      svelte: `<Splitter grip panels={[{ id: "list", size: 30, minSize: 20, content: list }, { id: "detail", content: detail }]} />`,
      vanilla: `Copy from splitter.html, then initSplitter(el).`,
    },
  },
  skeleton: {
    description: "a quiet shape that pulses where something is still loading, sized like what takes its place",
    files: { react: ["skeleton.tsx"], vue: ["Skeleton.vue"], svelte: ["Skeleton.svelte"], vanilla: ["skeleton.js", "skeleton.html"] },
    usage: {
      react: `<Skeleton className="h-4 w-48" />   <Skeleton circle className="size-10" />`,
      vue: `<Skeleton class="h-4 w-48" />   <Skeleton circle class="size-10" />`,
      svelte: `<Skeleton class="h-4 w-48" />   <Skeleton circle class="size-10" />`,
      vanilla: `Copy from skeleton.html and size each one.`,
    },
  },
  accordion: {
    description: "questions that open to their answers, divided by lines or as cards",
    files: { react: ["accordion.tsx"], vue: ["Accordion.vue"], svelte: ["Accordion.svelte"], vanilla: ["accordion.js", "accordion.html"] },
    usage: {
      react: `<Accordion items={[{ value: "shipping", title: "How long does shipping take?", content: "Two to four days." }]} variant="boxed" />`,
      vue: `<Accordion :items="[{ value: 'shipping', title: 'How long does shipping take?' }]"><template #shipping>Two to four days.</template></Accordion>`,
      svelte: `<Accordion items={[{ value: "shipping", title: "How long does shipping take?" }]}>{#snippet content(value)}Two to four days.{/snippet}</Accordion>`,
      vanilla: `Copy from accordion.html, then initAccordion(el).`,
    },
  },
  popover: {
    description: "a floating card with an arrow, opened by a click, for a little more than a tooltip holds",
    files: { react: ["popover.tsx"], vue: ["Popover.vue"], svelte: ["Popover.svelte"], vanilla: ["popover.js", "popover.html"] },
    usage: {
      react: `<Popover title="Share this store" trigger={(props) => <Button {...props}>Share</Button>}>{link}</Popover>`,
      vue: `<Popover title="Share this store"><template #trigger="{ props }"><Button v-bind="props">Share</Button></template>...</Popover>`,
      svelte: `<Popover title="Share this store">{#snippet trigger(props)}<Button {...props}>Share</Button>{/snippet}</Popover>`,
      vanilla: `Copy the popover from popover.html, then initPopover(el).`,
    },
  },
  tooltip: {
    description: "a short note that shows on hover or focus",
    files: { react: ["tooltip.tsx"], vue: ["Tooltip.vue"], svelte: ["Tooltip.svelte"], vanilla: ["popover.js", "popover.html"] },
    usage: {
      react: `<Tooltip content="Saves without closing" trigger={(props) => <Button {...props}>Save</Button>} />`,
      vue: `<Tooltip content="Saves without closing"><template #trigger="{ props }"><Button v-bind="props">Save</Button></template></Tooltip>`,
      svelte: `<Tooltip content="Saves without closing">{#snippet trigger(props)}<Button {...props}>Save</Button>{/snippet}</Tooltip>`,
      vanilla: `Copy the tooltip from popover.html, then initTooltip(el).`,
    },
  },
  sheet: {
    description: "a dialog that slides in from an edge of the screen, for filters, details and menus on phones",
    files: { react: ["sheet.tsx"], vue: ["Sheet.vue"], svelte: ["Sheet.svelte"], vanilla: ["sheet.js", "sheet.html"] },
    // Its body scrolls in a Scroll Area, so adding a sheet adds one.
    uses: ["scroll-area"],
    usage: {
      react: `<Sheet title="Filters" side="right" trigger={(props) => <Button {...props}>Filters</Button>}>{(close) => ...}</Sheet>`,
      vue: `<Sheet title="Filters" side="right"><template #trigger="{ props }"><Button v-bind="props">Filters</Button></template>...</Sheet>`,
      svelte: `<Sheet title="Filters" side="right">{#snippet trigger(props)}<Button {...props}>Filters</Button>{/snippet}</Sheet>`,
      vanilla: `Copy from sheet.html, then initSheet(el); data-midone-close inside closes it.`,
    },
  },
  field: {
    description: "a label over a control, with a hint under it and an error that replaces the hint; Label is the label on its own",
    files: { react: ["field.tsx"], vue: ["Field.vue", "Label.vue"], svelte: ["Field.svelte", "Label.svelte"], vanilla: ["field.js", "field.html"] },
    usage: {
      react: `<Field label="Email" htmlFor="email" description="Receipts go here." error={errors.email}><Input id="email" aria-invalid={!!errors.email} /></Field>`,
      vue: `<Field label="Email" for="email" description="Receipts go here." :error="errors.email"><Input id="email" /></Field>`,
      svelte: `<Field label="Email" for="email" description="Receipts go here." error={errors.email}><Input id="email" /></Field>`,
      vanilla: `Copy from field.html; data-invalid on the root and aria-invalid on the control show an error.`,
    },
  },
  "native-select": {
    description: "the browser's own select, dressed like Input; for short lists and mobile",
    files: { react: ["native-select.tsx"], vue: ["NativeSelect.vue"], svelte: ["NativeSelect.svelte"], vanilla: ["native-select.js", "native-select.html"] },
    usage: {
      react: `<NativeSelect name="country"><option>Indonesia</option></NativeSelect>`,
      vue: `<NativeSelect v-model="country"><option>Indonesia</option></NativeSelect>`,
      svelte: `<NativeSelect bind:value={country}><option>Indonesia</option></NativeSelect>`,
      vanilla: `Copy from native-select.html.`,
    },
  },
  progress: {
    description: "a bar (Progress) or a ring (ProgressCircle) that fills to a value",
    files: { react: ["progress.tsx"], vue: ["Progress.vue", "ProgressCircle.vue"], svelte: ["Progress.svelte", "ProgressCircle.svelte"], vanilla: ["progress.js", "progress.html"] },
    usage: {
      react: `<Progress value={64} label="Upload" />   <ProgressCircle value={64} size="lg" />`,
      vue: `<Progress :value="64" label="Upload" />   <ProgressCircle :value="64" size="lg" />`,
      svelte: `<Progress value={64} label="Upload" />   <ProgressCircle value={64} size="lg" />`,
      vanilla: `Copy from progress.html; setProgress(el, 80) moves it.`,
    },
  },
  table: {
    description: "rows of data, plain or boxed (each row a card), boxed rows optionally raised",
    files: { react: ["table.tsx"], vue: ["Table.vue"], svelte: ["Table.svelte"], vanilla: ["table.js", "table.html"] },
    usage: {
      react: `<Table columns={[{ key: "id", label: "Order" }, { key: "total", label: "Total", align: "end", render: (o) => money(o.total) }]} rows={orders} variant="boxed" />`,
      vue: `<Table :columns="columns" :rows="orders" variant="boxed"><template #cell-total="{ row }">{{ money(row.total) }}</template></Table>`,
      svelte: `<Table {columns} rows={orders} variant="boxed">{#snippet cell(row, key)}...{/snippet}</Table>`,
      vanilla: `Copy the <table> from table.html.`,
    },
  },
  badge: {
    description: "a small label in the Button's seven colors and four looks",
    files: { react: ["badge.tsx"], vue: ["Badge.vue"], svelte: ["Badge.svelte"], vanilla: ["badge.js", "badge.html"] },
    usage: {
      react: `<Badge variant="success">Paid</Badge>`,
      vue: `<Badge variant="success">Paid</Badge>`,
      svelte: `<Badge variant="success">Paid</Badge>`,
      vanilla: `Copy a <span> from badge.html.`,
    },
  },
  alert: {
    description: "a message in the Button's colors and looks, with an optional icon and a close button",
    files: { react: ["alert.tsx"], vue: ["Alert.vue"], svelte: ["Alert.svelte"], vanilla: ["alert.js", "alert.html"] },
    usage: {
      react: `<Alert variant="success" title="Store is live" closable>Buyers can order from now on.</Alert>`,
      vue: `<Alert variant="success" title="Store is live" closable>Buyers can order from now on.</Alert>`,
      svelte: `<Alert variant="success" title="Store is live" closable>Buyers can order from now on.</Alert>`,
      vanilla: `Copy from alert.html; its close button removes it.`,
    },
  },
  "floating-panel": {
    description: "a small window over the page, moved by its header and resized from any edge; folds to its header or fills the screen, opens beside its trigger, and with defaultPosition and onRectChange comes back where it was left after a reload",
    files: { react: ["floating-panel.tsx"], vue: ["FloatingPanel.vue"], svelte: ["FloatingPanel.svelte"], vanilla: ["floating-panel.js", "floating-panel.html"] },
    usage: {
      react: `<FloatingPanel title="Notes" trigger={(props) => <Button {...props}>Notes</Button>}>...</FloatingPanel>`,
      vue: `<FloatingPanel title="Notes"><template #trigger="{ props }"><Button v-bind="props">Notes</Button></template>...</FloatingPanel>`,
      svelte: `<FloatingPanel title="Notes">{#snippet trigger(props)}<Button {...props}>Notes</Button>{/snippet}...</FloatingPanel>`,
      vanilla: `Copy from floating-panel.html, then initFloatingPanel(el); data-width and data-height set its first size.`,
    },
  },
  timeline: {
    description: "what happened, newest first: a dot per event in its color, a title, a line of detail and when, the dots joined by a thin line",
    files: { react: ["timeline.tsx"], vue: ["Timeline.vue"], svelte: ["Timeline.svelte"], vanilla: ["timeline.js", "timeline.html"] },
    usage: {
      react: `<Timeline items={[{ title: "Payment failed", description: "Card declined", time: "Dec 3", variant: "danger" }, { title: "Subscription started", time: "May 3" }]} />`,
      vue: `<Timeline :items="events" />   (each { title, description?, time?, variant? })`,
      svelte: `<Timeline items={events} />   (each { title, description?, time?, variant? })`,
      vanilla: `Copy the <ol> from timeline.html, one <li> per event.`,
    },
  },
  box: {
    description: "Midone's card: a bordered panel, optionally raised with one or two layers under it",
    files: { react: ["box.tsx"], vue: ["Box.vue"], svelte: ["Box.svelte"], vanilla: ["box.js", "box.html"] },
    usage: { react: `<Box raised="single">...</Box>`, vue: `<Box raised="single">...</Box>`, svelte: `<Box raised="single">...</Box>`, vanilla: `Copy a <div> from box.html.` },
  },
  separator: {
    description: "a hairline between things, across or down",
    files: { react: ["separator.tsx"], vue: ["Separator.vue"], svelte: ["Separator.svelte"], vanilla: ["separator.js", "separator.html"] },
    usage: { react: `<Separator orientation="vertical" />`, vue: `<Separator orientation="vertical" />`, svelte: `<Separator orientation="vertical" />`, vanilla: `Copy from separator.html.` },
  },
  breadcrumb: {
    description: "where the page sits, as links, the last one being the page itself; with max, the middle steps of a long trail fold into ... that opens them as a menu",
    files: { react: ["breadcrumb.tsx"], vue: ["Breadcrumb.vue"], svelte: ["Breadcrumb.svelte"], vanilla: ["breadcrumb.js", "breadcrumb.html"] },
    usage: {
      react: `<Breadcrumb items={[{ label: "Store", href: "/" }, { label: "Inventory" }]} />   <Breadcrumb items={trail} max={3} navigate={(href) => router.push(href)} />`,
      vue: `<Breadcrumb :items="[{ label: 'Store', href: '/' }, { label: 'Inventory' }]" />   <Breadcrumb :items="trail" :max="3" :navigate="(href) => router.push(href)" />`,
      svelte: `<Breadcrumb items={[{ label: "Store", href: "/" }, { label: "Inventory" }]} />   <Breadcrumb items={trail} max={3} navigate={goto} />`,
      vanilla: `Copy the <nav> from breadcrumb.html; one with "..." needs initBreadcrumb(nav), and initBreadcrumb(nav, { navigate }) sends its links through a router.`,
    },
  },
  avatar: {
    description: "a picture, or initials while it loads or when there is none, in three sizes",
    files: { react: ["avatar.tsx"], vue: ["Avatar.vue"], svelte: ["Avatar.svelte"], vanilla: ["avatar.js", "avatar.html"] },
    usage: {
      react: `<Avatar src={user.photo} alt={user.name} fallback="RP" />`,
      vue: `<Avatar :src="user.photo" :alt="user.name" fallback="RP" />`,
      svelte: `<Avatar src={user.photo} alt={user.name} fallback="RP" />`,
      vanilla: `Copy from avatar.html, then initAvatar(el).`,
    },
  },
  button: {
    description: "a button in seven colors (primary, secondary, success, danger, pending, warning, ghost), four looks (filled, outline, flat, text) and four sizes",
    files: { react: ["button.tsx"], vue: ["Button.vue"], svelte: ["Button.svelte"], vanilla: ["button.js", "button.html"] },
    usage: {
      react: `<Button variant="danger" look="outline" size="sm" onClick={remove}>Delete</Button>`,
      vue: `<Button variant="danger" look="outline" size="sm" @click="remove">Delete</Button>`,
      svelte: `<Button variant="danger" look="outline" size="sm" onclick={remove}>Delete</Button>`,
      vanilla: `Copy a <button> from button.html; buttonClass({ variant, look, size }) gives the classes in JavaScript.`,
    },
  },
  input: {
    description: "a single-line text field, in four sizes; aria-invalid shows an error",
    files: { react: ["input.tsx"], vue: ["Input.vue"], svelte: ["Input.svelte"], vanilla: ["input.js", "input.html"] },
    usage: {
      react: `<Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />`,
      vue: `<Input v-model="email" placeholder="Email" />`,
      svelte: `<Input bind:value={email} placeholder="Email" />`,
      vanilla: `Copy an <input> from input.html.`,
    },
  },
  textarea: {
    description: "a multi-line text field that grows with its text",
    files: { react: ["input.tsx"], vue: ["Textarea.vue"], svelte: ["Textarea.svelte"], vanilla: ["input.js", "input.html"] },
    usage: {
      react: `<Textarea placeholder="Notes" />   (from "./input")`,
      vue: `<Textarea v-model="notes" placeholder="Notes" />`,
      svelte: `<Textarea bind:value={notes} placeholder="Notes" />`,
      vanilla: `Copy a <textarea> from input.html.`,
    },
  },
  switch: {
    description: "an on/off toggle with a label",
    files: { react: ["switch.tsx"], vue: ["Switch.vue"], svelte: ["Switch.svelte"], vanilla: ["switch.js", "switch.html"] },
    usage: {
      react: `<Switch label="Autopilot" checked={on} onCheckedChange={setOn} />`,
      vue: `<Switch v-model:checked="on" label="Autopilot" />`,
      svelte: `<Switch bind:checked={on} label="Autopilot" />`,
      vanilla: `Copy from switch.html, then initSwitch(el, { onCheckedChange }) for each [data-midone="switch"].`,
    },
  },
  checkbox: {
    description: "a checkbox with a label; can be half checked (indeterminate)",
    files: { react: ["checkbox.tsx"], vue: ["Checkbox.vue"], svelte: ["Checkbox.svelte"], vanilla: ["checkbox.js", "checkbox.html"] },
    usage: {
      react: `<Checkbox label="Accept the terms" checked={ok} onCheckedChange={(c) => setOk(c === true)} />`,
      vue: `<Checkbox v-model:checked="ok" label="Accept the terms" />`,
      svelte: `<Checkbox bind:checked={ok} label="Accept the terms" />`,
      vanilla: `Copy from checkbox.html, then initCheckbox(el) for each [data-midone="checkbox"].`,
    },
  },
  "radio-group": {
    description: "pick one of a few options, stacked or in a row",
    files: { react: ["radio-group.tsx"], vue: ["RadioGroup.vue"], svelte: ["RadioGroup.svelte"], vanilla: ["checkbox.js", "checkbox.html"] },
    usage: {
      react: `<RadioGroup label="Plan" items={[{ value: "monthly", label: "Monthly" }, { value: "yearly", label: "Yearly" }]} value={plan} onValueChange={setPlan} />`,
      vue: `<RadioGroup v-model="plan" label="Plan" :items="[{ value: 'monthly', label: 'Monthly' }]" />`,
      svelte: `<RadioGroup bind:value={plan} label="Plan" items={[{ value: "monthly", label: "Monthly" }]} />`,
      vanilla: `Copy the radio group from checkbox.html, then initRadioGroup(el) for each [data-midone="radio-group"].`,
    },
  },
  tabs: {
    description: "switch between panels with a row of tabs",
    files: { react: ["tabs.tsx"], vue: ["Tabs.vue"], svelte: ["Tabs.svelte"], vanilla: ["tabs.js", "tabs.html"] },
    usage: {
      react: `<Tabs items={[{ value: "overview", label: "Overview", content: <Overview /> }, { value: "orders", label: "Orders", content: <Orders /> }]} />`,
      vue: `<Tabs :items="[{ value: 'overview', label: 'Overview' }]"><template #overview>...</template></Tabs>`,
      svelte: `<Tabs items={[{ value: "overview", label: "Overview" }]}>{#snippet content(value)}...{/snippet}</Tabs>`,
      vanilla: `Copy from tabs.html (the nth trigger shows the nth content), then initTabs(el).`,
    },
  },
  dialog: {
    description: "a modal card over a dimmed page, opened by a trigger, with a title, a description and what you put in it",
    files: { react: ["dialog.tsx"], vue: ["Dialog.vue"], svelte: ["Dialog.svelte"], vanilla: ["dialog.js", "dialog.html"] },
    // Its body scrolls in a Scroll Area, so adding a dialog adds one.
    uses: ["scroll-area"],
    usage: {
      react: `<Dialog title="Delete this file?" trigger={(props) => <Button {...props}>Delete</Button>}>{(close) => <Button onClick={close}>Cancel</Button>}</Dialog>`,
      vue: `<Dialog title="Delete this file?"><template #trigger="{ props }"><Button v-bind="props">Delete</Button></template><template #default="{ close }"><Button @click="close">Cancel</Button></template></Dialog>`,
      svelte: `<Dialog title="Delete this file?">{#snippet trigger(props)}<Button {...props}>Delete</Button>{/snippet}{#snippet children(close)}<Button onclick={close}>Cancel</Button>{/snippet}</Dialog>`,
      vanilla: `Copy from dialog.html; anything with data-midone-close closes it. initDialog(el) returns { open, close, stop }.`,
    },
  },
  menu: {
    description: "a dropdown list of actions under a trigger, with shortcuts, separators, labels, submenus, checkbox items that stay open (a filter) and radio items that pick one (a sort order)",
    files: { react: ["menu.tsx"], vue: ["Menu.vue", "MenuPopup.vue", "MenuItems.vue", "MenuSub.vue", "menu.ts"], svelte: ["Menu.svelte", "MenuPopup.svelte", "MenuItems.svelte", "MenuSub.svelte", "menu.ts"], vanilla: ["menu.js", "menu.html"] },
    usage: {
      react: `<Menu items={[{ value: "edit", label: "Edit", shortcut: "⌘E" }, { type: "submenu", value: "move", label: "Move to", items: folders }, { type: "separator" }, { value: "delete", label: "Delete" }]} trigger={(props) => <Button {...props}>Actions</Button>} onSelect={run} />`,
      vue: `<Menu :items="items" @select="run"><template #trigger="{ props }"><Button v-bind="props">Actions</Button></template></Menu>`,
      svelte: `<Menu {items} onSelect={run}>{#snippet trigger(props)}<Button {...props}>Actions</Button>{/snippet}</Menu>`,
      vanilla: `Copy from menu.html, then initMenu(el, { onSelect: (value) => ... }).`,
    },
  },
  "context-menu": {
    description: "Menu's list opened by a right click (or a long press) on an area, at the pointer: a file, a row, a desktop",
    files: { react: ["context-menu.tsx"], vue: ["ContextMenu.vue"], svelte: ["ContextMenu.svelte"], vanilla: ["context-menu.js", "context-menu.html"] },
    uses: ["menu"],
    usage: {
      react: `<ContextMenu items={[{ value: "rename", label: "Rename" }, { value: "delete", label: "Delete" }]} onSelect={run} trigger={(props) => <div {...props}>{file}</div>} />`,
      vue: `<ContextMenu :items="items" @select="run"><template #trigger="{ props }"><div v-bind="props">...</div></template></ContextMenu>`,
      svelte: `<ContextMenu {items} onSelect={run}>{#snippet trigger(props)}<div {...props}>...</div>{/snippet}</ContextMenu>`,
      vanilla: `Copy from context-menu.html, then initContextMenu(el, { onSelect: (value) => ... }).`,
    },
  },
  menubar: {
    description: "a row of menus along the top of an app (File, Edit, View): one opens on a click, then the others on hover or with the arrow keys",
    files: { react: ["menubar.tsx"], vue: ["Menubar.vue", "MenubarMenu.vue"], svelte: ["Menubar.svelte", "MenubarMenu.svelte"], vanilla: ["menubar.js", "menubar.html"] },
    uses: ["menu"],
    usage: {
      react: `<Menubar menus={[{ value: "file", label: "File", items: [{ value: "new", label: "New", shortcut: "⌘N" }] }, { value: "edit", label: "Edit", items: editItems }]} onSelect={run} />`,
      vue: `<Menubar :menus="menus" @select="run" />`,
      svelte: `<Menubar {menus} onSelect={run} />`,
      vanilla: `Copy from menubar.html, then initMenubar(el, { onSelect: (value) => ... }).`,
    },
  },
  select: {
    description: "pick one option from a list that opens under a field; sends its value with a form",
    files: { react: ["select.tsx"], vue: ["Select.vue"], svelte: ["Select.svelte"], vanilla: ["select.js", "select.html"] },
    usage: {
      react: `<Select label="Plan" placeholder="Pick a plan" items={[{ value: "monthly", label: "Monthly" }]} value={plan} onValueChange={setPlan} name="plan" />`,
      vue: `<Select v-model="plan" label="Plan" placeholder="Pick a plan" :items="items" name="plan" />`,
      svelte: `<Select bind:value={plan} label="Plan" placeholder="Pick a plan" {items} name="plan" />`,
      vanilla: `Copy from select.html (one item per option, with data-value; name on the hidden <select>), then initSelect(el).`,
    },
  },
  "pin-input": {
    description: "a code typed a character a box (a sign-in code, a PIN): the focus moves along, a pasted code fills every box, and it can offer the code a phone receives by text",
    files: { react: ["pin-input.tsx"], vue: ["PinInput.vue"], svelte: ["PinInput.svelte"], vanilla: ["pin-input.js", "pin-input.html"] },
    usage: {
      react: `<PinInput label="Sign-in code" length={6} otp onComplete={(code) => verify(code)} />`,
      vue: `<PinInput v-model="code" label="Sign-in code" otp @complete="verify" />`,
      svelte: `<PinInput bind:value={code} label="Sign-in code" otp onComplete={verify} />`,
      vanilla: `Copy from pin-input.html (an input a box), then initPinInput(el, { onComplete }).`,
    },
  },
  rating: {
    description: "stars to give a score with (hovered ones light up, arrow keys move) or to show one read only, half stars included",
    files: { react: ["rating.tsx"], vue: ["Rating.vue"], svelte: ["Rating.svelte"], vanilla: ["rating.js", "rating.html"] },
    usage: {
      react: `<Rating label="How was it?" defaultValue={4} onValueChange={save} />   <Rating value={4.5} allowHalf readOnly size="sm" />`,
      vue: `<Rating v-model="score" label="How was it?" />   <Rating :model-value="4.5" allow-half read-only size="sm" />`,
      svelte: `<Rating bind:value={score} label="How was it?" />   <Rating value={4.5} allowHalf readOnly size="sm" />`,
      vanilla: `Copy from rating.html, then initRating(el, { onValueChange }); data-value, data-allow-half, data-read-only.`,
    },
  },
  "tags-input": {
    description: "words kept as tags in one field (labels, emails, skills): Enter or a comma adds one, a pasted list adds them all, Backspace takes the last off, a double click edits one",
    files: { react: ["tags-input.tsx"], vue: ["TagsInput.vue"], svelte: ["TagsInput.svelte"], vanilla: ["tags-input.js", "tags-input.html"] },
    usage: {
      react: `<TagsInput label="Labels" defaultValue={["Design"]} placeholder="Add a label" onValueChange={setLabels} />`,
      vue: `<TagsInput v-model="labels" label="Labels" placeholder="Add a label" />`,
      svelte: `<TagsInput bind:value={labels} label="Labels" placeholder="Add a label" />`,
      vanilla: `Copy from tags-input.html (its <template> draws a tag), then initTagsInput(el, { onValueChange }); data-value holds the first tags as JSON.`,
    },
  },
  "number-input": {
    description: "a number typed or stepped with a minus and a plus, kept between a min and a max, stepping on held presses and the arrow keys, formatted for the locale (currency, percent)",
    files: { react: ["number-input.tsx"], vue: ["NumberInput.vue"], svelte: ["NumberInput.svelte"], vanilla: ["number-input.js", "number-input.html"] },
    usage: {
      react: `<NumberInput label="Seats" defaultValue={5} min={1} max={20} onValueChange={setSeats} />`,
      vue: `<NumberInput v-model="seats" label="Seats" :min="1" :max="20" />`,
      svelte: `<NumberInput bind:value={seats} label="Seats" min={1} max={20} />`,
      vanilla: `Copy from number-input.html, then initNumberInput(el, { onValueChange }); data-min, data-max, data-step.`,
    },
  },
  "file-upload": {
    description: "a place to drop files or pick them, and the list of what was picked: each file's kind, size and count checked, and why one was turned down said in words",
    files: { react: ["file-upload.tsx"], vue: ["FileUpload.vue"], svelte: ["FileUpload.svelte"], vanilla: ["file-upload.js", "file-upload.html"] },
    usage: {
      react: `<FileUpload label="Receipts" accept={["image/*", "application/pdf"]} maxFiles={5} hint="Pictures or PDFs, up to 5" onFilesChange={setFiles} />`,
      vue: `<FileUpload label="Receipts" :accept="['image/*']" :max-files="5" @files-change="(f) => (files = f)" />`,
      svelte: `<FileUpload label="Receipts" accept={["image/*"]} maxFiles={5} onFilesChange={(f) => (files = f)} />`,
      vanilla: `Copy from file-upload.html (its <template> lists a file), then initFileUpload(el, { onFilesChange }); data-accept, data-max-files, data-max-file-size.`,
    },
  },
  "toggle-group": {
    description: "a row of buttons where one stays pressed (a view: list, board, calendar) or several do (text styles); the arrow keys move between them",
    files: { react: ["toggle-group.tsx"], vue: ["ToggleGroup.vue"], svelte: ["ToggleGroup.svelte"], vanilla: ["toggle-group.js", "toggle-group.html"] },
    usage: {
      react: `<ToggleGroup aria-label="View" items={[{ value: "list", label: "List" }, { value: "board", label: "Board" }]} defaultValue={["list"]} onValueChange={([v]) => setView(v)} />`,
      vue: `<ToggleGroup v-model="view" aria-label="View" :items="[{ value: 'list', label: 'List' }, { value: 'board', label: 'Board' }]" />`,
      svelte: `<ToggleGroup bind:value={view} aria-label="View" items={[{ value: "list", label: "List" }, { value: "board", label: "Board" }]} />`,
      vanilla: `Copy from toggle-group.html, then initToggleGroup(el, { onValueChange }); data-value, data-multiple.`,
    },
  },
  steps: {
    description: "where someone is in a task done in steps: each step's number (a check once done) and name, joined by a line that fills in; a done step can be clicked to go back",
    files: { react: ["steps.tsx"], vue: ["Steps.vue"], svelte: ["Steps.svelte"], vanilla: ["steps.js", "steps.html"] },
    usage: {
      react: `<Steps steps={[{ title: "Your business" }, { title: "Payments" }, { title: "Go live" }]} step={step} onStepChange={setStep} />`,
      vue: `<Steps v-model:step="step" :steps="[{ title: 'Your business' }, { title: 'Payments' }]" />`,
      svelte: `<Steps bind:step steps={[{ title: "Your business" }, { title: "Payments" }]} />`,
      vanilla: `Copy from steps.html, then const s = initSteps(el, { onStepChange }); s.next(), s.prev(), s.go(i).`,
    },
  },
  "hover-card": {
    description: "more about a name or a link on hovering or focusing it (a person's card, a page's preview); opens after a moment and stays while the pointer moves into it",
    files: { react: ["hover-card.tsx"], vue: ["HoverCard.vue"], svelte: ["HoverCard.svelte"], vanilla: ["hover-card.js", "hover-card.html"] },
    usage: {
      react: `<HoverCard trigger={(props) => <a {...props} href="/people/amara">Amara</a>}>...</HoverCard>`,
      vue: `<HoverCard><template #trigger="{ props }"><a v-bind="props" href="/people/amara">Amara</a></template>...</HoverCard>`,
      svelte: `<HoverCard>{#snippet trigger(props)}<a {...props} href="/people/amara">Amara</a>{/snippet}...</HoverCard>`,
      vanilla: `Copy from hover-card.html, then initHoverCard(el); data-placement, data-open-delay.`,
    },
  },
};

/**
 * Blocks: pieces of a screen made from the components above, in each stack's blocks/ folder.
 * `uses` are the components a block needs; adding a block adds them too. A block's files sit in
 * blocks/ inside the components' folder and import the components as their neighbours (../).
 */
export const blocks = {
  "agent-runs": {
    title: "Agents at work",
    group: "AI agents",
    description: "the assistants' runs, live: timers roll, new runs slide in, finished ones settle with a check, and a payment waits for your approval",
    uses: ["box", "button", "badge"],
    files: { react: ["blocks/agent-runs.tsx"], vue: ["blocks/AgentRuns.vue"], svelte: ["blocks/AgentRuns.svelte"], vanilla: ["blocks/agent-runs.js", "blocks/agent-runs.html"] },
    usage: {
      react: `<AgentRuns />`,
      vue: `<AgentRuns />`,
      svelte: `<AgentRuns />`,
      vanilla: `Copy the markup from blocks/agent-runs.html, then initAgentRuns(el).`,
    },
  },
  "connect-apps": {
    title: "Connect apps",
    group: "AI chat",
    description: "the assistant's prompt box with a strip that offers to connect the café's apps, linking them one by one along a line",
    uses: ["button"],
    files: { react: ["blocks/connect-apps.tsx"], vue: ["blocks/ConnectApps.vue"], svelte: ["blocks/ConnectApps.svelte"], vanilla: ["blocks/connect-apps.js", "blocks/connect-apps.html"] },
    usage: {
      react: `<ConnectApps />`,
      vue: `<ConnectApps />`,
      svelte: `<ConnectApps />`,
      vanilla: `Copy the markup from blocks/connect-apps.html, then initConnectApps(el).`,
    },
  },
  "voice-assistant": {
    title: "Voice assistant",
    group: "AI chat",
    description: "a call with the café's assistant: a breathing orb, the call timer, captions, mute and end",
    uses: ["box", "button"],
    files: { react: ["blocks/voice-assistant.tsx"], vue: ["blocks/VoiceAssistant.vue"], svelte: ["blocks/VoiceAssistant.svelte"], vanilla: ["blocks/voice-assistant.js", "blocks/voice-assistant.html"] },
    usage: {
      react: `<VoiceAssistant />`,
      vue: `<VoiceAssistant />`,
      svelte: `<VoiceAssistant />`,
      vanilla: `Copy the markup from blocks/voice-assistant.html, then initVoiceAssistant(el).`,
    },
  },
  "prompt-box": {
    title: "Prompt box",
    group: "AI chat",
    description: "where you ask the assistant: attach, web search and reasoning switches, a model picker with credits, and the month's usage",
    uses: [],
    files: { react: ["blocks/prompt-box.tsx"], vue: ["blocks/PromptBox.vue"], svelte: ["blocks/PromptBox.svelte"], vanilla: ["blocks/prompt-box.js", "blocks/prompt-box.html"] },
    usage: {
      react: `<PromptBox />`,
      vue: `<PromptBox />`,
      svelte: `<PromptBox />`,
      vanilla: `Copy the markup from blocks/prompt-box.html, then initPromptBox(el).`,
    },
  },
  "call-recap": {
    title: "Call recap",
    group: "AI chat",
    description: "the assistant writes up a supplier call: the transcript is read, then the summary, decisions and action items arrive one by one",
    uses: ["box", "button"],
    files: { react: ["blocks/call-recap.tsx"], vue: ["blocks/CallRecap.vue"], svelte: ["blocks/CallRecap.svelte"], vanilla: ["blocks/call-recap.js", "blocks/call-recap.html"] },
    usage: {
      react: `<CallRecap />`,
      vue: `<CallRecap />`,
      svelte: `<CallRecap />`,
      vanilla: `Copy the markup from blocks/call-recap.html, then initCallRecap(el).`,
    },
  },
  "compare-answers": {
    title: "Compare answers",
    group: "AI chat",
    description: "one prompt, three models answering side by side as they write, with time, length and the fastest marked",
    uses: ["badge", "box", "button"],
    files: { react: ["blocks/compare-answers.tsx"], vue: ["blocks/CompareAnswers.vue"], svelte: ["blocks/CompareAnswers.svelte"], vanilla: ["blocks/compare-answers.js", "blocks/compare-answers.html"] },
    usage: {
      react: `<CompareAnswers />`,
      vue: `<CompareAnswers />`,
      svelte: `<CompareAnswers />`,
      vanilla: `Copy the markup from blocks/compare-answers.html, then initCompareAnswers(el).`,
    },
  },
  "menu-photos": {
    title: "Menu photos",
    group: "AI chat",
    description: "the assistant draws four pictures for the new winter drinks, each tile counting up until its drink appears, and you pick one for the menu",
    uses: ["box", "button", "illustration"],
    files: { react: ["blocks/menu-photos.tsx"], vue: ["blocks/MenuPhotos.vue"], svelte: ["blocks/MenuPhotos.svelte"], vanilla: ["blocks/menu-photos.js", "blocks/menu-photos.html"] },
    usage: {
      react: `<MenuPhotos />`,
      vue: `<MenuPhotos />`,
      svelte: `<MenuPhotos />`,
      vanilla: `Copy the markup from blocks/menu-photos.html, then initMenuPhotos(el).`,
    },
  },
  "plain-reply": {
    title: "Plain reply",
    group: "AI chat",
    description: "a stiff reply to a customer, rewritten in plain words a phrase at a time, with the first draft a click away",
    uses: ["box", "button"],
    files: { react: ["blocks/plain-reply.tsx"], vue: ["blocks/PlainReply.vue"], svelte: ["blocks/PlainReply.svelte"], vanilla: ["blocks/plain-reply.js", "blocks/plain-reply.html"] },
    usage: {
      react: `<PlainReply />`,
      vue: `<PlainReply />`,
      svelte: `<PlainReply />`,
      vanilla: `Copy the markup from blocks/plain-reply.html, then initPlainReply(el).`,
    },
  },
  "chart-answer": {
    title: "Chart answer",
    group: "AI chat",
    description: "a question about the café's numbers, answered with a short text and the weeks drawn as bars, follow-ups underneath",
    uses: ["box", "button"],
    files: { react: ["blocks/chart-answer.tsx"], vue: ["blocks/ChartAnswer.vue"], svelte: ["blocks/ChartAnswer.svelte"], vanilla: ["blocks/chart-answer.js", "blocks/chart-answer.html"] },
    usage: {
      react: `<ChartAnswer />`,
      vue: `<ChartAnswer />`,
      svelte: `<ChartAnswer />`,
      vanilla: `Copy the markup from blocks/chart-answer.html, then initChartAnswer(el).`,
    },
  },
  "usage-limit": {
    title: "Usage limit",
    group: "AI chat",
    description: "messages left in the current window, a reset countdown, and a lighter model to switch to",
    uses: ["box", "button"],
    files: { react: ["blocks/usage-limit.tsx"], vue: ["blocks/UsageLimit.vue"], svelte: ["blocks/UsageLimit.svelte"], vanilla: ["blocks/usage-limit.js", "blocks/usage-limit.html"] },
    usage: {
      react: `<UsageLimit />`,
      vue: `<UsageLimit />`,
      svelte: `<UsageLimit />`,
      vanilla: `Copy the markup from blocks/usage-limit.html, then initUsageLimit(el).`,
    },
  },
  "streaming-table": {
    title: "Streaming table",
    group: "AI chat",
    description: "the assistant builds a table as it reads: rows arrive one by one, a count shows how far, and it copies as CSV",
    uses: ["box", "button"],
    files: { react: ["blocks/streaming-table.tsx"], vue: ["blocks/StreamingTable.vue"], svelte: ["blocks/StreamingTable.svelte"], vanilla: ["blocks/streaming-table.js", "blocks/streaming-table.html"] },
    usage: {
      react: `<StreamingTable />`,
      vue: `<StreamingTable />`,
      svelte: `<StreamingTable />`,
      vanilla: `Copy the markup from blocks/streaming-table.html, then initStreamingTable(el).`,
    },
  },
  "cited-answer": {
    title: "Cited answer",
    group: "AI chat",
    description: "an answer with its sources: a row of source badges and a count that opens the list, each with where it lives",
    uses: ["box"],
    files: { react: ["blocks/cited-answer.tsx"], vue: ["blocks/CitedAnswer.vue"], svelte: ["blocks/CitedAnswer.svelte"], vanilla: ["blocks/cited-answer.js", "blocks/cited-answer.html"] },
    usage: {
      react: `<CitedAnswer />`,
      vue: `<CitedAnswer />`,
      svelte: `<CitedAnswer />`,
      vanilla: `Copy the markup from blocks/cited-answer.html, then initCitedAnswer(el).`,
    },
  },
  "assistant-picker": {
    title: "Assistant picker",
    group: "AI chat",
    description: "a chip for which assistant you are talking to, opening the list of assistants with what each one does",
    uses: [],
    files: { react: ["blocks/assistant-picker.tsx"], vue: ["blocks/AssistantPicker.vue"], svelte: ["blocks/AssistantPicker.svelte"], vanilla: ["blocks/assistant-picker.js", "blocks/assistant-picker.html"] },
    usage: {
      react: `<AssistantPicker />`,
      vue: `<AssistantPicker />`,
      svelte: `<AssistantPicker />`,
      vanilla: `Copy the markup from blocks/assistant-picker.html, then initAssistantPicker(el).`,
    },
  },
  "prompt-improver": {
    title: "Prompt improver",
    group: "AI chat",
    description: "a prompt box whose Improve button rewrites a few words into a fuller prompt as you watch, with Undo",
    uses: ["button"],
    files: { react: ["blocks/prompt-improver.tsx"], vue: ["blocks/PromptImprover.vue"], svelte: ["blocks/PromptImprover.svelte"], vanilla: ["blocks/prompt-improver.js", "blocks/prompt-improver.html"] },
    usage: {
      react: `<PromptImprover />`,
      vue: `<PromptImprover />`,
      svelte: `<PromptImprover />`,
      vanilla: `Copy the markup from blocks/prompt-improver.html, then initPromptImprover(el).`,
    },
  },
  "assistant-message": {
    title: "Assistant message",
    group: "AI chat",
    description: "one reply from the assistant: the words fade in, then copy, thumbs and write-again actions appear",
    uses: ["box"],
    files: { react: ["blocks/assistant-message.tsx"], vue: ["blocks/AssistantMessage.vue"], svelte: ["blocks/AssistantMessage.svelte"], vanilla: ["blocks/assistant-message.js", "blocks/assistant-message.html"] },
    usage: {
      react: `<AssistantMessage />`,
      vue: `<AssistantMessage />`,
      svelte: `<AssistantMessage />`,
      vanilla: `Copy the markup from blocks/assistant-message.html, then initAssistantMessage(el).`,
    },
  },
  "thinking-steps": {
    title: "Thinking steps",
    group: "AI chat",
    description: "the assistant's thoughts written out while a timer counts, folding into the steps it took once done",
    uses: ["box"],
    files: { react: ["blocks/thinking-steps.tsx"], vue: ["blocks/ThinkingSteps.vue"], svelte: ["blocks/ThinkingSteps.svelte"], vanilla: ["blocks/thinking-steps.js", "blocks/thinking-steps.html"] },
    usage: {
      react: `<ThinkingSteps />`,
      vue: `<ThinkingSteps />`,
      svelte: `<ThinkingSteps />`,
      vanilla: `Copy the markup from blocks/thinking-steps.html, then initThinkingSteps(el).`,
    },
  },
  "source-quote": {
    title: "Source quote",
    group: "AI chat",
    description: "a sentence with a numbered source chip that opens the source as a card, with the line it came from marked",
    uses: ["box"],
    files: { react: ["blocks/source-quote.tsx"], vue: ["blocks/SourceQuote.vue"], svelte: ["blocks/SourceQuote.svelte"], vanilla: ["blocks/source-quote.js", "blocks/source-quote.html"] },
    usage: {
      react: `<SourceQuote />`,
      vue: `<SourceQuote />`,
      svelte: `<SourceQuote />`,
      vanilla: `Copy the markup from blocks/source-quote.html, then initSourceQuote(el).`,
    },
  },
  "effort-dial": {
    title: "Effort dial",
    group: "AI chat",
    description: "how hard the assistant thinks: four stops on a ticked track, with the time and credits each one costs",
    uses: ["box"],
    files: { react: ["blocks/effort-dial.tsx"], vue: ["blocks/EffortDial.vue"], svelte: ["blocks/EffortDial.svelte"], vanilla: ["blocks/effort-dial.js", "blocks/effort-dial.html"] },
    usage: {
      react: `<EffortDial />`,
      vue: `<EffortDial />`,
      svelte: `<EffortDial />`,
      vanilla: `Copy the markup from blocks/effort-dial.html, then initEffortDial(el).`,
    },
  },
  "starter-prompts": {
    title: "Starter prompts",
    group: "AI chat",
    description: "what to ask when the chat is empty: quick chips and cards that come in one by one, and send when picked",
    uses: ["button"],
    files: { react: ["blocks/starter-prompts.tsx"], vue: ["blocks/StarterPrompts.vue"], svelte: ["blocks/StarterPrompts.svelte"], vanilla: ["blocks/starter-prompts.js", "blocks/starter-prompts.html"] },
    usage: {
      react: `<StarterPrompts />`,
      vue: `<StarterPrompts />`,
      svelte: `<StarterPrompts />`,
      vanilla: `Copy the markup from blocks/starter-prompts.html, then initStarterPrompts(el).`,
    },
  },
  "answer-feedback": {
    title: "Answer feedback",
    group: "AI chat",
    description: "the actions under a reply, with a thumbs down that opens reasons to pick, a note and Send",
    uses: ["box", "button"],
    files: { react: ["blocks/answer-feedback.tsx"], vue: ["blocks/AnswerFeedback.vue"], svelte: ["blocks/AnswerFeedback.svelte"], vanilla: ["blocks/answer-feedback.js", "blocks/answer-feedback.html"] },
    usage: {
      react: `<AnswerFeedback />`,
      vue: `<AnswerFeedback />`,
      svelte: `<AnswerFeedback />`,
      vanilla: `Copy the markup from blocks/answer-feedback.html, then initAnswerFeedback(el).`,
    },
  },
  "review-queue": {
    title: "Review queue",
    group: "AI chat",
    description: "bills the assistant sorted, one at a time on a stack to accept or skip, with progress and a list view",
    uses: ["button"],
    files: { react: ["blocks/review-queue.tsx"], vue: ["blocks/ReviewQueue.vue"], svelte: ["blocks/ReviewQueue.svelte"], vanilla: ["blocks/review-queue.js", "blocks/review-queue.html"] },
    usage: {
      react: `<ReviewQueue />`,
      vue: `<ReviewQueue />`,
      svelte: `<ReviewQueue />`,
      vanilla: `Copy the markup from blocks/review-queue.html, then initReviewQueue(el).`,
    },
  },
};
