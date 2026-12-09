export const STACKS = ["react", "vue", "svelte", "vanilla"] as const;
export const COMPONENTS = ["button", "input", "switch", "checkbox", "tabs", "dialog", "menu", "select"] as const;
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
