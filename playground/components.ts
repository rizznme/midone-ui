export const STACKS = ["react", "vue", "svelte", "vanilla"] as const;
export const COMPONENTS = ["button", "input", "switch", "checkbox", "tabs", "dialog", "menu", "select", "badge", "alert", "box", "breadcrumb", "avatar", "field", "progress", "table", "accordion", "popover", "sheet", "slider", "pagination", "scroll-area", "toast", "combobox", "carousel", "date-picker", "chart", "map", "file-icon", "illustration", "animated-number", "elastic-slider", "range-histogram", "image-compare", "activity-heatmap", "calendar", "hold-to-confirm", "command", "timeline", "floating-panel", "pin-input", "rating", "tags-input", "number-input", "file-upload", "toggle-group", "steps", "hover-card", "context-menu", "menubar", "splitter", "skeleton"] as const;
export const TIMELINE = [
  { title: "Payment failed", description: "Card declined, retrying in 3 days", time: "Dec 3, 2026", variant: "danger" as const },
  { title: "Invoice paid", description: "$214.92", time: "Nov 3, 2026", variant: "success" as const },
  { title: "Subscription started", description: "Growth plan", time: "May 3, 2025" },
];
export const INPUT_SIZES = ["sm", "md", "lg", "xl"] as const;
// The same buttons in every stack: each look in each color, then each size.
export const BUTTON_LOOKS = ["filled", "outline", "flat", "text"] as const;
export const BUTTON_VARIANTS = ["primary", "secondary", "success", "danger", "pending", "warning", "ghost"] as const;
export const BUTTON_SIZES = ["sm", "md", "lg", "xl"] as const;
export const label = (s: string) => s[0].toUpperCase() + s.slice(1);
export const PLANS = [{ value: "monthly", label: "Monthly" }, { value: "yearly", label: "Yearly", description: "Two months free" }, { value: "lifetime", label: "Lifetime", disabled: true }];
export const SIZES_T = [{ value: "s", label: "Small" }, { value: "m", label: "Medium" }, { value: "l", label: "Large" }];
export const TABS = [{ value: "overview", label: "Overview", text: "Sales are up 12% on last month." }, { value: "orders", label: "Orders", text: "1,304 orders, 8 waiting." }, { value: "settings", label: "Settings", text: "Store name, address and payments." }, { value: "archive", label: "Archive", text: "Old orders.", disabled: true }];
export const MENU = [{ value: "edit", label: "Edit", shortcut: "⌘E" }, { value: "duplicate", label: "Duplicate", shortcut: "⌘D" }, { value: "archive", label: "Archive", disabled: true }, { type: "separator" as const }, { value: "delete", label: "Delete" }, { type: "separator" as const }, { value: "archived", label: "Show archived", type: "checkbox" as const }, { value: "drafts", label: "Show drafts", type: "checkbox" as const }, { type: "separator" as const }, { type: "label" as const, label: "Sort by" }, { type: "radio" as const, name: "sort", value: "newest", label: "Newest" }, { type: "radio" as const, name: "sort", value: "oldest", label: "Oldest" }, { type: "separator" as const }, { type: "submenu" as const, value: "move", label: "Move to", items: [{ value: "inbox", label: "Inbox" }, { value: "spam", label: "Spam" }] }];
export const MENU_PICKED = { sort: "newest" };
// Context Menu's: what a file's right click offers.
export const CONTEXT_MENU = [{ value: "open", label: "Open", shortcut: "⌘O" }, { value: "rename", label: "Rename" }, { type: "submenu" as const, value: "share", label: "Share", items: [{ value: "link", label: "Copy link" }, { value: "email", label: "Email" }] }, { type: "separator" as const }, { value: "delete", label: "Delete" }];
// Menubar's: an app's File, Edit and View.
export const MENUBAR = [
  { value: "file", label: "File", items: [{ value: "new", label: "New", shortcut: "⌘N" }, { value: "open", label: "Open…", shortcut: "⌘O" }, { type: "separator" as const }, { type: "submenu" as const, value: "export", label: "Export", items: [{ value: "pdf", label: "PDF" }, { value: "csv", label: "CSV" }] }] },
  { value: "edit", label: "Edit", items: [{ value: "undo", label: "Undo", shortcut: "⌘Z" }, { value: "redo", label: "Redo", shortcut: "⇧⌘Z", disabled: true }] },
  { value: "view", label: "View", items: [{ value: "sidebar", label: "Show sidebar", type: "checkbox" as const }, { type: "separator" as const }, { type: "radio" as const, name: "density", value: "comfortable", label: "Comfortable" }, { type: "radio" as const, name: "density", value: "compact", label: "Compact" }] },
];
export const MENUBAR_CHECKED = ["sidebar"];
export const MENUBAR_PICKED = { density: "comfortable" };
// Splitter's: a list and what is picked in it.
export const SPLIT = [{ id: "list", size: 35, minSize: 20, text: "Orders" }, { id: "detail", text: "Order #1304" }];
export const SPLIT_CLASS = "h-48 rounded-box border border-border";
export const SPLIT_PANEL_CLASS = "flex items-center justify-center text-muted-foreground";
export const CRUMBS = [{ label: "Store", href: "#store" }, { label: "Products", href: "#products" }, { label: "Inventory" }];
export const PHOTO = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#1e3a8a"/><circle cx="20" cy="16" r="7" fill="#bfdbfe"/><rect x="8" y="26" width="24" height="14" rx="7" fill="#bfdbfe"/></svg>');
export const COMMANDS = [
  { value: "/orders", label: "Orders", group: "Pages", description: "Every order today", hint: "/orders" },
  { value: "/products", label: "Products", group: "Pages", description: "The catalog", hint: "/products", keywords: ["catalog"] },
  { value: "/customers", label: "Customers", group: "Pages", hint: "/customers", disabled: true },
  { value: "rina", label: "Rina Putri", group: "People", description: "Manager", image: PHOTO },
  { value: "new-product", label: "Add a product", group: "Actions" },
  { value: "export", label: "Export orders", group: "Actions", hint: "CSV" },
];
export const LONG_CRUMBS = [{ label: "Store", href: "#store" }, { label: "Products", href: "#products" }, { label: "Shoes", href: "#shoes" }, { label: "Running", href: "#running" }, { label: "Inventory" }];
export const COLUMNS = [{ key: "id", label: "Order" }, { key: "buyer", label: "Buyer" }, { key: "status", label: "Status" }, { key: "total", label: "Total", align: "end" as const }];
export const ORDERS = [{ id: "#1304", buyer: "Marcus Hale", status: "Waiting", total: "$73.90" }, { id: "#1303", buyer: "Rina Putri", status: "Paid", total: "$48.90" }, { id: "#1302", buyer: "Sarah Lee", status: "Shipped", total: "$120.00" }];
export const FAQ = [{ value: "shipping", title: "How long does shipping take?", text: "Two to four days in Java, a week elsewhere." }, { value: "returns", title: "Can I return an order?", text: "Within 14 days, unworn and with its tags." }, { value: "gift", title: "Can I send it as a gift?", text: "Yes, add a note at checkout.", disabled: true }];
export const ROWS = Array.from({ length: 24 }, (_, i) => `Order #${1304 - i}`);
export const CITIES = [{ value: "jakarta", label: "Jakarta" }, { value: "surabaya", label: "Surabaya" }, { value: "bandung", label: "Bandung" }, { value: "medan", label: "Medan" }, { value: "semarang", label: "Semarang" }, { value: "makassar", label: "Makassar", disabled: true }, { value: "yogyakarta", label: "Yogyakarta" }];
export const SLIDES = ["Spring sale", "New arrivals", "Free shipping", "Gift cards", "Members only"];
export const SLIDE_CLASS = "flex h-36 items-center justify-center bg-muted text-lg font-medium";
export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
export const SALES = [{ label: "This year", data: [320, 410, 380, 520, 610, 580, 690, 740] }, { label: "Last year", data: [280, 300, 350, 390, 420, 480, 450, 520], color: "secondary" as const, dashed: true }];
export const BY_CHANNEL = [{ label: "Store", data: [120, 150, 140, 180, 210, 190, 230, 250] }, { label: "Marketplace", data: [80, 95, 110, 105, 140, 160, 150, 175] }];
export const SHARE = { labels: ["Paid", "Waiting", "Refunded"], series: [{ label: "Orders", data: [62, 28, 10] }], colors: ["success" as const, "pending" as const, "danger" as const] };
export const STORES = [{ lng: 106.8227, lat: -6.1944, title: "Jakarta store", description: "Open 9 to 21" }, { lng: 106.8456, lat: -6.2297, title: "Warehouse", description: "Ships by 15:00" }, { lng: 106.7942, lat: -6.2615, title: "Pickup point" }];
// The illustrations shown in the demo, every one of them.
export const DISHES = ["burger", "latte", "fries", "pasta", "donut", "milkshake", "sandwich", "curry", "wings", "hotdog", "cupcake", "lemonade", "coldbrew", "noodles", "salad", "tea"] as const;
// Animated Number's demo: a count to step past 99 and 100, and totals to go through.
export const COUNT_START = 98;
export const TOTALS = [1284.5, 1310.25, 998.4, 12040, 87.9];
export const USD = { style: "currency", currency: "USD" } as const;
export const COUNT_CLASS = "min-w-16 text-center text-4xl font-semibold tracking-tight";
export const TOTAL_CLASS = "text-2xl font-semibold tracking-tight";
export const FILES = ["Q3 report.pdf", "Contract.docx", "Orders.xlsx", "Pitch.pptx", "Photos.zip", "notes.txt"];

// The motion components' demos: a volume, a nightly rate over how the rates spread, a dashboard
// from wireframe to finished, half a year of orders, and a delete that has to be held.
export const VOLUME = 64;
export const RATE_BARS = [2, 3, 5, 8, 12, 18, 22, 26, 24, 20, 17, 15, 18, 21, 16, 12, 9, 7, 5, 4, 3, 2, 2, 1];
export const RATE_RANGE: [number, number] = [60, 240];
const svgUri = (svg: string) => "data:image/svg+xml;utf8," + encodeURIComponent(svg);
const frame = (inner: string, bg: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><rect width="320" height="200" fill="${bg}"/>${inner}</svg>`;
export const COMPARE_BEFORE = {
  src: svgUri(frame(
    '<g fill="none" stroke="#a1a1aa" stroke-width="1.5" stroke-dasharray="4 3"><rect x="10" y="10" width="60" height="180" rx="6"/><rect x="80" y="10" width="230" height="24" rx="5"/>' +
    '<rect x="80" y="44" width="70" height="44" rx="6"/><rect x="160" y="44" width="70" height="44" rx="6"/><rect x="240" y="44" width="70" height="44" rx="6"/><rect x="80" y="98" width="230" height="92" rx="6"/>' +
    '<path d="M80 98 310 190M310 98 80 190"/></g><g fill="#d4d4d8"><rect x="20" y="26" width="40" height="5" rx="2.5"/><rect x="20" y="40" width="32" height="5" rx="2.5"/><rect x="20" y="54" width="36" height="5" rx="2.5"/></g>',
    "#f4f4f5",
  )),
  alt: "A dashboard as a wireframe",
};
export const COMPARE_AFTER = {
  src: svgUri(frame(
    '<rect x="10" y="10" width="60" height="180" rx="6" fill="#1e3a8a"/><g fill="#bfdbfe"><rect x="20" y="26" width="40" height="5" rx="2.5"/><rect x="20" y="40" width="32" height="5" rx="2.5" opacity=".6"/><rect x="20" y="54" width="36" height="5" rx="2.5" opacity=".6"/></g>' +
    '<rect x="80" y="10" width="230" height="24" rx="5" fill="#fff"/><g fill="#fff"><rect x="80" y="44" width="70" height="44" rx="6"/><rect x="160" y="44" width="70" height="44" rx="6"/><rect x="240" y="44" width="70" height="44" rx="6"/><rect x="80" y="98" width="230" height="92" rx="6"/></g>' +
    '<g fill="#2563eb"><rect x="90" y="56" width="34" height="8" rx="2"/><rect x="170" y="56" width="28" height="8" rx="2"/><rect x="250" y="56" width="38" height="8" rx="2"/></g><g fill="#cbd5e1"><rect x="90" y="70" width="22" height="5" rx="2"/><rect x="170" y="70" width="30" height="5" rx="2"/><rect x="250" y="70" width="20" height="5" rx="2"/></g>' +
    '<path d="M92 176 C120 150 140 168 170 140 S220 150 245 124 S285 132 298 112 V180 H92Z" fill="#bfdbfe"/><path d="M92 176 C120 150 140 168 170 140 S220 150 245 124 S285 132 298 112" fill="none" stroke="#2563eb" stroke-width="2.5"/>',
    "#f1f5f9",
  )),
  alt: "The same dashboard finished",
};
export const COMPARE_CLASS = "aspect-[16/10] max-w-md";
// Half a year of orders, the same every time: busier on weekdays, quieter some weeks, a few empty days.
export const HEATMAP_END = "2026-12-24";
export const HEATMAP_DAYS = (() => {
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const end = Date.parse(`${HEATMAP_END}T00:00:00Z`);
  return Array.from({ length: 182 }, (_, i) => {
    const t = end - i * 86_400_000;
    const weekday = new Date(t).getUTCDay();
    const base = weekday === 0 || weekday === 6 ? 2 : 6;
    const count = rand() < 0.12 ? 0 : Math.round(base * (0.4 + rand() * 1.6) * (1 + Math.sin(i / 9) * 0.35));
    return { date: new Date(t).toISOString().slice(0, 10), count };
  }).reverse();
})();

export const CALENDAR_TODAY = "2026-12-24";
export const CALENDAR_EVENTS = [
  { id: "webinar", title: "Webinar: Pricing", start: "2026-12-01", end: "2026-12-02" },
  { id: "mixer", title: "Supplier mixer", start: "2026-12-08", variant: "success" as const },
  { id: "stock", title: "Stock take", start: "2026-12-08", variant: "warning" as const },
  { id: "promo", title: "Year-end promo", start: "2026-12-08", end: "2026-12-12", variant: "danger" as const },
  { id: "review", title: "Quarterly review", start: "2026-12-08", variant: "secondary" as const },
  { id: "workshop", title: "Customer workshop", start: "2026-12-11", end: "2026-12-14", variant: "pending" as const },
  { id: "party", title: "Holiday party", start: "2026-12-23", end: "2026-12-24", variant: "success" as const },
  { id: "plan", title: "Year-end planning", start: "2026-12-29", end: "2027-01-02" },
];
export const SKILLS = ["Speed", "Quality", "Cost", "Safety", "Delivery"];
export const SKILL_SERIES = [{ label: "This year", data: [80, 72, 64, 90, 76] }, { label: "Last year", data: [65, 70, 58, 82, 60], color: "secondary" as const, dashed: true }];
export const GAUGE = { labels: ["Used", "Left"], series: [{ label: "Storage", data: [68, 32] }], colors: ["primary" as const, "secondary" as const] };

// The form and progress components' demos: the same names, values and labels in every stack.
export const VIEWS = [{ value: "list", label: "List" }, { value: "board", label: "Board" }, { value: "calendar", label: "Calendar" }];
export const STYLES = [{ value: "bold", label: "Bold" }, { value: "italic", label: "Italic" }, { value: "underline", label: "Underline" }];
export const SETUP = [{ title: "Your business" }, { title: "Payments" }, { title: "Go live" }];
export const LABELS = ["Design", "Billing"];
export const RECEIPTS = ["image/*", "application/pdf"];
