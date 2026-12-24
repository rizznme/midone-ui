export const STACKS = ["react", "vue", "svelte", "vanilla"] as const;
export const COMPONENTS = ["button", "input", "switch", "checkbox", "tabs", "dialog", "menu", "select", "badge", "alert", "box", "breadcrumb", "avatar", "field", "progress", "table", "accordion", "popover", "sheet", "slider", "pagination", "scroll-area", "toast", "combobox", "carousel", "date-picker", "chart", "map", "file-icon", "illustration", "animated-number", "command", "timeline", "floating-panel"] as const;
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
export const MENU = [{ value: "edit", label: "Edit", shortcut: "⌘E" }, { value: "duplicate", label: "Duplicate", shortcut: "⌘D" }, { value: "archive", label: "Archive", disabled: true }, { type: "separator" as const }, { value: "delete", label: "Delete" }, { type: "separator" as const }, { value: "archived", label: "Show archived", type: "checkbox" as const }, { value: "drafts", label: "Show drafts", type: "checkbox" as const }];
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
