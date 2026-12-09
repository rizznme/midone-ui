export const STACKS = ["react", "vue", "svelte", "vanilla"] as const;
export const COMPONENTS = ["button", "input", "switch", "checkbox", "tabs", "dialog", "menu", "select", "badge", "alert", "box", "breadcrumb", "avatar", "field", "progress", "table", "accordion", "popover", "sheet", "slider", "pagination", "scroll-area", "toast"] as const;
export const INPUT_SIZES = ["sm", "md", "lg", "xl"] as const;
// The same buttons in every stack: each look in each color, then each size.
export const BUTTON_LOOKS = ["filled", "outline", "flat", "text"] as const;
export const BUTTON_VARIANTS = ["primary", "secondary", "success", "danger", "pending", "warning", "ghost"] as const;
export const BUTTON_SIZES = ["sm", "md", "lg", "xl"] as const;
export const label = (s: string) => s[0].toUpperCase() + s.slice(1);
export const PLANS = [{ value: "monthly", label: "Monthly" }, { value: "yearly", label: "Yearly" }, { value: "lifetime", label: "Lifetime", disabled: true }];
export const SIZES_T = [{ value: "s", label: "Small" }, { value: "m", label: "Medium" }, { value: "l", label: "Large" }];
export const TABS = [{ value: "overview", label: "Overview", text: "Sales are up 12% on last month." }, { value: "orders", label: "Orders", text: "1,304 orders, 8 waiting." }, { value: "settings", label: "Settings", text: "Store name, address and payments." }, { value: "archive", label: "Archive", text: "Old orders.", disabled: true }];
export const MENU = [{ value: "edit", label: "Edit", shortcut: "⌘E" }, { value: "duplicate", label: "Duplicate", shortcut: "⌘D" }, { value: "archive", label: "Archive", disabled: true }, { type: "separator" as const }, { value: "delete", label: "Delete" }];
export const CRUMBS = [{ label: "Store", href: "#store" }, { label: "Products", href: "#products" }, { label: "Inventory" }];
export const PHOTO = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#1e3a8a"/><circle cx="20" cy="16" r="7" fill="#bfdbfe"/><rect x="8" y="26" width="24" height="14" rx="7" fill="#bfdbfe"/></svg>');
export const COLUMNS = [{ key: "id", label: "Order" }, { key: "buyer", label: "Buyer" }, { key: "status", label: "Status" }, { key: "total", label: "Total", align: "end" as const }];
export const ORDERS = [{ id: "#1304", buyer: "Marcus Hale", status: "Waiting", total: "$73.90" }, { id: "#1303", buyer: "Rina Putri", status: "Paid", total: "$48.90" }, { id: "#1302", buyer: "Sarah Lee", status: "Shipped", total: "$120.00" }];
export const FAQ = [{ value: "shipping", title: "How long does shipping take?", text: "Two to four days in Java, a week elsewhere." }, { value: "returns", title: "Can I return an order?", text: "Within 14 days, unworn and with its tags." }, { value: "gift", title: "Can I send it as a gift?", text: "Yes, add a note at checkout.", disabled: true }];
export const ROWS = Array.from({ length: 24 }, (_, i) => `Order #${1304 - i}`);
