// The templates' blocks as the gallery lists them: scripts/.template-blocks-raw.json (every card of
// every page, from `node scripts/template-blocks.mjs list`) into site/lib/template-blocks.json:
// a name for each, its group (by what it is: Stats, Charts, Tables...), and the repeats left out.
//
//   node scripts/template-blocks-catalog.mjs
//
// What a rule gets wrong goes in OVERRIDES (by the block's key: source, page and index).
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(import.meta.url), "../..");
const raw = JSON.parse(readFileSync(join(ROOT, "scripts/.template-blocks-raw.json"), "utf8"));

/** The Midone pages' names, as its menu (midone-react/src/menu.ts) gives them: a card's heading is
 *  the first on most of its pages, so the page's own <h1> doesn't name the page. */
const MIDONE_PAGES = { "/login": "Sign in", "/register": "Sign up", "/404": "Not found" };
{
  let parent = null;
  for (const line of readFileSync(join(ROOT, "../midone-react/src/menu.ts"), "utf8").split("\n")) {
    const title = line.match(/title: "([^"]+)"/)?.[1];
    const to = line.match(/to: "([^"]+)"/)?.[1];
    if (title && !to) parent = title;
    else if (title && to) MIDONE_PAGES[to] = line.startsWith("      ") && parent ? `${parent}, ${title.charAt(0).toLowerCase()}${title.slice(1)}` : title;
  }
}

/** The groups, in the gallery's order, each with a line for its heading. */
export const GROUPS = [
  ["Stats", "Key numbers, each with its change and what it is measured against."],
  ["Charts", "Trends, mixes and comparisons, drawn in the template's colours."],
  ["Tables", "Lists of records with search, filters, sorting and row actions."],
  ["Lists", "Feeds, queues and short lists inside a card."],
  ["Forms", "Fields, choices and the steps of filling something in."],
  ["Settings", "Account, workspace and app settings, a row per choice."],
  ["Calendars and schedules", "Days, weeks and who is where, booked by dragging or picking."],
  ["Maps", "Places on a map in the template's look."],
  ["Messaging", "Inboxes, chats and comments."],
  ["Commerce", "Products, orders, a point of sale and reviews."],
  ["Billing and invoices", "Invoices, payments, payment methods and payouts."],
  ["Pricing", "Plans, what each includes and how they compare."],
  ["Profiles and teams", "People, their teams and what they work on."],
  ["Progress", "Goals, checklists and how far along something is."],
  ["Content", "Posts, articles and the editor that writes them."],
  ["Files", "Uploads, documents and folders."],
  ["Onboarding", "First steps, setup wizards and invitations."],
  ["Illustrations", "How a whole process runs, drawn end to end."],
  ["Help", "Help centres, questions and ways to reach a person."],
  ["Sign in", "Sign-in, sign-up and recovery pages."],
  ["Errors", "Not found and server error pages."],
];

/** Kez's apps and pages by their first part, for a block's place ("Kez Billing"). */
const KEZ_APP = { billing: "Billing", workforce: "Workforce", energy: "Energy installs", resources: "Resource planning" };
const placeOf = (source, path) => {
  if (source === "midone") return "Midone";
  if (source === "rocketman") return "Rocketman";
  if (source === "tailwise") return "Tailwise";
  const app = KEZ_APP[path.split("/")[1]];
  return app ? `Kez ${app}` : "Kez";
};

/** A block's key: where it is. */
const keyOf = (source, path, index) => `${source}:${path}:${index}`;

/** What the rules get wrong: a key's group, title or { skip: true }. */
const OVERRIDES = {
  // Tailwise: every card named, the strips beside its apps and the repeated cards left out.
  "tailwise:/hospital:2": { title: "Patient admissions", group: "Charts" },
  "tailwise:/factory:2": { title: "Demographic summary", group: "Charts" },
  "tailwise:/cafe:1": { title: "Order overview", group: "Charts" },
  "tailwise:/factory:3": { title: "Targets and delays", group: "Charts" },
  "tailwise:/factory:0": { title: "Production insights", group: "Charts" },
  "tailwise:/cafe:2": { title: "Revenue analysis", group: "Charts" },
  "tailwise:/factory:4": { title: "Production delays", group: "Lists" },
  "tailwise:/factory:1": { title: "Production efficiency", group: "Charts" },
  "tailwise:/hospital:3": { title: "Bed occupancy", group: "Charts" },
  "tailwise:/hospital:4": { title: "Department performance", group: "Charts" },
  "tailwise:/hotel:1": { title: "Occupancy vs revenue", group: "Charts" },
  "tailwise:/hotel:3": { title: "Occupancy overview", group: "Charts" },
  "tailwise:/hotel:4": { title: "Booking distribution", group: "Charts" },
  "tailwise:/cafe:3": { title: "Sales breakdown", group: "Charts" },
  "tailwise:/factory:5": { title: "Live output", group: "Charts" },
  "tailwise:/profile/events:0": { skip: true },
  "tailwise:/profile/events:2": { skip: true },
  "tailwise:/profile/events:3": { skip: true },
  "tailwise:/profile/events:4": { skip: true },
  "tailwise:/profile/events:5": { skip: true },
  "tailwise:/profile/events:6": { skip: true },
  "tailwise:/profile/events:7": { skip: true },
  "tailwise:/profile/achievements:0": { skip: true },
  "tailwise:/profile/achievements:2": { skip: true },
  "tailwise:/profile/achievements:3": { skip: true },
  "tailwise:/profile/achievements:4": { skip: true },
  "tailwise:/profile/achievements:5": { skip: true },
  "tailwise:/profile/achievements:6": { skip: true },
  "tailwise:/profile/achievements:7": { skip: true },
  "tailwise:/profile/achievements:8": { skip: true },
  "tailwise:/profile/achievements:9": { skip: true },
  "tailwise:/profile/contacts:0": { skip: true },
  "tailwise:/profile/contacts:2": { skip: true },
  "tailwise:/profile/contacts:3": { skip: true },
  "tailwise:/profile/contacts:4": { skip: true },
  "tailwise:/profile/contacts:5": { skip: true },
  "tailwise:/profile/contacts:6": { skip: true },
  "tailwise:/profile/contacts:7": { skip: true },
  "tailwise:/profile/contacts:8": { skip: true },
  "tailwise:/profile/contacts:9": { skip: true },
  "tailwise:/profile/default:0": { skip: true },
  "tailwise:/settings/email:0": { skip: true },
  "tailwise:/settings/email:1": { skip: true },
  "tailwise:/settings/security:0": { skip: true },
  "tailwise:/settings/security:1": { skip: true },
  "tailwise:/settings/preferences:0": { skip: true },
  "tailwise:/settings/preferences:1": { skip: true },
  "tailwise:/settings/two-factor:0": { skip: true },
  "tailwise:/settings/two-factor:1": { skip: true },
  "tailwise:/settings/devices:0": { skip: true },
  "tailwise:/settings/devices:1": { skip: true },
  "tailwise:/settings/notifications:0": { skip: true },
  "tailwise:/settings/notifications:1": { skip: true },
  "tailwise:/settings/connected-services:0": { skip: true },
  "tailwise:/settings/connected-services:1": { skip: true },
  "tailwise:/settings/social-links:0": { skip: true },
  "tailwise:/settings/social-links:1": { skip: true },
  "tailwise:/settings/deactivate:0": { skip: true },
  "tailwise:/settings/deactivate:1": { skip: true },
  "tailwise:/inbox:0": { skip: true },
  "tailwise:/file-manager:0": { skip: true },
  "tailwise:/file-manager/grid:0": { skip: true },
  "tailwise:/point-of-sale:0": { skip: true },
  "tailwise:/file-manager/grid:1": { title: "File grid", group: "Files" },
  "tailwise:/file-manager:1": { title: "File manager", group: "Files" },
  "tailwise:/:0": { title: "General report", group: "Stats" },
  "tailwise:/:1": { title: "Performance insights", group: "Stats" },
  "tailwise:/:2": { title: "Recent orders", group: "Tables" },
  "tailwise:/crm:0": { title: "Project statistics", group: "Stats" },
  "tailwise:/crm:1": { title: "Contact details", group: "Profiles and teams" },
  "tailwise:/crm:2": { title: "Invite team member", group: "Onboarding" },
  "tailwise:/crm:3": { title: "Team collaboration", group: "Files" },
  "tailwise:/hospital:0": { title: "Hospital general report", group: "Charts" },
  "tailwise:/hospital:1": { title: "Patient overview", group: "Charts" },
  "tailwise:/banking:0": { title: "Current balance", group: "Billing and invoices" },
  "tailwise:/banking:1": { title: "Recent activity", group: "Lists" },
  "tailwise:/banking:2": { title: "Quick links", group: "Billing and invoices" },
  "tailwise:/banking:3": { title: "Send payments", group: "Billing and invoices" },
  "tailwise:/banking:4": { title: "Request money", group: "Billing and invoices" },
  "tailwise:/banking:5": { title: "Issue a refund", group: "Billing and invoices" },
  "tailwise:/banking:6": { title: "Create a subscription", group: "Billing and invoices" },
  "tailwise:/banking:7": { title: "Create an invoice", group: "Billing and invoices" },
  "tailwise:/cafe:0": { title: "Cafe insight", group: "Stats" },
  "tailwise:/cafe:4": { title: "Recent sales", group: "Tables" },
  "tailwise:/crypto:0": { title: "Wallet", group: "Stats" },
  "tailwise:/crypto:1": { title: "Market", group: "Charts" },
  "tailwise:/crypto:2": { title: "Withdrawal", group: "Forms" },
  "tailwise:/crypto:3": { title: "Exchange", group: "Forms" },
  "tailwise:/crypto:4": { title: "Account", group: "Profiles and teams" },
  "tailwise:/crypto:5": { title: "Recent transactions", group: "Lists" },
  "tailwise:/hotel:0": { title: "Hotel performance", group: "Stats" },
  "tailwise:/hotel:2": { title: "Activity stream", group: "Lists" },
  "tailwise:/inbox:1": { title: "Inbox", group: "Messaging" },
  "tailwise:/chat:0": { title: "Chat list", group: "Messaging" },
  "tailwise:/chat:1": { title: "Chat conversation", group: "Messaging" },
  "tailwise:/point-of-sale:1": { title: "Point of sale", group: "Commerce" },
  "tailwise:/point-of-sale:2": { title: "My orders", group: "Commerce" },
  "tailwise:/calendar:0": { title: "Schedule", group: "Calendars and schedules" },
  "tailwise:/calendar:1": { title: "Calendar", group: "Calendars and schedules" },
  "tailwise:/users:0": { title: "Users", group: "Tables" },
  "tailwise:/departments:0": { title: "Departments", group: "Tables" },
  "tailwise:/users/new:0": { title: "Add user", group: "Forms" },
  "tailwise:/profile:0": { title: "Profile header", group: "Profiles and teams" },
  "tailwise:/profile:1": { title: "Activity feed", group: "Lists" },
  "tailwise:/profile:2": { title: "Recent messages", group: "Messaging" },
  "tailwise:/profile:3": { title: "Upcoming events", group: "Calendars and schedules" },
  "tailwise:/profile:4": { title: "Projects", group: "Progress" },
  "tailwise:/profile:5": { title: "Complete your profile", group: "Progress" },
  "tailwise:/profile:6": { title: "Profile details", group: "Profiles and teams" },
  "tailwise:/profile/events:1": { title: "Event card", group: "Calendars and schedules" },
  "tailwise:/profile/achievements:1": { title: "Achievement card", group: "Progress" },
  "tailwise:/profile/contacts:1": { title: "Contact card", group: "Profiles and teams" },
  "tailwise:/profile/default:1": { title: "Two-factor prompt", group: "Settings" },
  "tailwise:/settings:0": { title: "Settings menu", group: "Settings" },
  "tailwise:/settings:1": { title: "Profile photo", group: "Settings" },
  "tailwise:/settings:2": { title: "Profile info", group: "Settings" },
  "tailwise:/settings/email:2": { title: "Email settings", group: "Settings" },
  "tailwise:/settings/security:2": { title: "Security", group: "Settings" },
  "tailwise:/settings/preferences:2": { title: "Preferences", group: "Settings" },
  "tailwise:/settings/two-factor:2": { title: "Two-factor authentication", group: "Settings" },
  "tailwise:/settings/devices:2": { title: "Device history", group: "Settings" },
  "tailwise:/settings/notifications:2": { title: "Notification settings", group: "Settings" },
  "tailwise:/settings/connected-services:2": { title: "Connected services", group: "Settings" },
  "tailwise:/settings/social-links:2": { title: "Social media links", group: "Settings" },
  "tailwise:/settings/deactivate:2": { title: "Account deactivation", group: "Settings" },
  "tailwise:/billing:0": { title: "Billing plan", group: "Billing and invoices" },
  "tailwise:/billing:1": { title: "Billing address", group: "Billing and invoices" },
  "tailwise:/billing:2": { title: "Payment method", group: "Billing and invoices" },
  "tailwise:/billing:3": { title: "Transaction history", group: "Billing and invoices" },
  "tailwise:/invoice:0": { title: "Invoice", group: "Billing and invoices" },
  "tailwise:/invoice:1": { title: "Invoice history", group: "Billing and invoices" },
  "tailwise:/categories:0": { title: "Categories", group: "Commerce" },
  "tailwise:/products:0": { title: "Products", group: "Tables" },
  "tailwise:/products/grid:0": { title: "Product grid", group: "Commerce" },
  "tailwise:/transactions:0": { title: "Transactions", group: "Tables" },
  "tailwise:/transactions/detail:0": { title: "Order summary", group: "Commerce" },
  "tailwise:/transactions/detail:1": { title: "Tracking info", group: "Progress" },
  "tailwise:/transactions/detail:2": { title: "Order details", group: "Commerce" },
  "tailwise:/sellers:0": { title: "Sellers", group: "Tables" },
  "tailwise:/sellers/detail:0": { title: "Seller profile", group: "Commerce" },
  "tailwise:/sellers/detail:1": { title: "Latest transactions", group: "Tables" },
  "tailwise:/sellers/detail:2": { title: "Seller details", group: "Commerce" },
  "tailwise:/reviews:0": { title: "Reviews", group: "Tables" },
  "tailwise:/products/new:0": { title: "Product information", group: "Forms" },
  "tailwise:/products/new:1": { title: "Upload product photos", group: "Files" },
  "tailwise:/products/new:2": { title: "Product details", group: "Forms" },
  "tailwise:/products/new:3": { title: "Product variants", group: "Forms" },
  "tailwise:/products/new:4": { title: "Product management", group: "Forms" },
  "tailwise:/products/new:5": { title: "Weight and shipping", group: "Forms" },
  "tailwise:/products/new:6": { title: "Form sections", group: "Lists" },
  "tailwise:/products/new:7": { title: "Tips", group: "Help" },
  "tailwise:/login:page": { title: "Sign in" },
  "tailwise:/register:page": { title: "Sign up" },
  "tailwise:/widgets/creative:0": { title: "Product booking", group: "Commerce" },
  "tailwise:/widgets/creative:1": { title: "Sign-in activity", group: "Lists" },
  "tailwise:/widgets/creative:2": { title: "Contact request", group: "Messaging" },
  "tailwise:/widgets/creative:3": { title: "Message sent", group: "Messaging" },
  "tailwise:/widgets/creative:4": { title: "Color picker", group: "Forms" },
  "tailwise:/widgets/creative:5": { title: "Team contacts", group: "Profiles and teams" },
  "tailwise:/widgets/creative:6": { title: "Event invitation", group: "Calendars and schedules" },
  "tailwise:/widgets/creative:7": { title: "Product promotion", group: "Commerce" },
  "tailwise:/widgets/creative:8": { title: "Contact card, with location", group: "Profiles and teams" },
  "tailwise:/widgets/creative:9": { title: "Article preview", group: "Content" },
  "tailwise:/widgets/creative:10": { title: "Photo upload", group: "Files" },
  "tailwise:/widgets/creative:11": { title: "Event notification", group: "Calendars and schedules" },
  "tailwise:/widgets/creative:12": { title: "Upcoming event", group: "Calendars and schedules" },
  "tailwise:/widgets/creative:13": { title: "Weather", group: "Stats" },
  "tailwise:/widgets/creative:14": { title: "Employee rating", group: "Profiles and teams" },
  "tailwise:/widgets/creative:15": { title: "Category picker", group: "Forms" },
  "tailwise:/widgets/dynamic:0": { title: "Event with seats", group: "Calendars and schedules" },
  "tailwise:/widgets/dynamic:1": { title: "Welcome back", group: "Onboarding" },
  "tailwise:/widgets/dynamic:2": { title: "Chat bubble", group: "Messaging" },
  "tailwise:/widgets/dynamic:3": { title: "Event promotion", group: "Content" },
  "tailwise:/widgets/dynamic:4": { title: "Message preview", group: "Messaging" },
  "tailwise:/widgets/dynamic:5": { skip: true },
  "tailwise:/widgets/dynamic:6": { title: "Now playing", group: "Lists" },
  "tailwise:/widgets/dynamic:7": { title: "File awaiting confirmation", group: "Files" },
  "tailwise:/widgets/dynamic:8": { title: "Event ticket", group: "Calendars and schedules" },
  "tailwise:/widgets/dynamic:9": { title: "Profile card", group: "Profiles and teams" },
  "tailwise:/widgets/dynamic:10": { title: "Person", group: "Profiles and teams" },
  "tailwise:/widgets/dynamic:11": { title: "Plan timeline", group: "Lists" },
  "tailwise:/widgets/dynamic:12": { title: "Subscription box", group: "Pricing" },
  "tailwise:/widgets/dynamic:13": { title: "Category chips", group: "Forms" },
  "tailwise:/widgets/dynamic:14": { title: "Store pick-up", group: "Maps" },
  "tailwise:/widgets/dynamic:15": { title: "Chat window", group: "Messaging" },
  "tailwise:/widgets/interactive:0": { title: "Team task card", group: "Progress" },
  "tailwise:/widgets/interactive:1": { title: "Book with readers", group: "Content" },
  "tailwise:/widgets/interactive:2": { title: "Lock screen", group: "Stats" },
  "tailwise:/widgets/interactive:3": { skip: true },
  "tailwise:/widgets/interactive:4": { title: "Weather, day", group: "Stats" },
  "tailwise:/widgets/interactive:5": { title: "Incoming call", group: "Messaging" },
  "tailwise:/widgets/interactive:6": { title: "Premium upgrade", group: "Pricing" },
  "tailwise:/widgets/interactive:7": { title: "Music player", group: "Lists" },
  "tailwise:/widgets/interactive:8": { title: "Ticket price", group: "Commerce" },
  "tailwise:/widgets/interactive:9": { title: "Quarterly goal", group: "Progress" },
  "tailwise:/widgets/interactive:10": { title: "Book card", group: "Commerce" },
  "tailwise:/widgets/interactive:11": { title: "Category list", group: "Forms" },
  "tailwise:/widgets/interactive:12": { title: "Delivery countdown", group: "Progress" },
  "tailwise:/widgets/interactive:13": { title: "Sale countdown", group: "Commerce" },
  "tailwise:/widgets/interactive:14": { title: "Workshop invitation", group: "Calendars and schedules" },
  "tailwise:/widgets/interactive:15": { title: "Employee card", group: "Profiles and teams" },
  "kez:/team/start:0": { title: "Invite your team", group: "Onboarding" },
  "kez:/team/start:1": { group: "Onboarding" },
  "kez:/account:0": { title: "Account summary", group: "Profiles and teams" },
  "kez:/people:0": { title: "Person card", group: "Profiles and teams" },
  "kez:/billing/invoices/in_5160:0": { title: "Invoice", group: "Billing and invoices" },
  "kez:/energy/leads/led_127:0": { title: "Lead stages", group: "Progress" },
  "kez:/resources/schedule:0": { title: "Bookings by person", group: "Calendars and schedules" },
  "kez:/projects:0": { title: "Projects", group: "Progress" },
  "kez:/activity:0": { title: "Activity feed", group: "Lists" },
  "kez:/workforce/schedule:0": { title: "Shift schedule", group: "Calendars and schedules" },
  "kez:/energy/installations:2": { group: "Progress" },
  "kez:/energy/projects/prj_212:1": { group: "Progress" },
  "kez:/billing/pricing/builder:2": { title: "Price preview", group: "Pricing" },
  "kez:/billing/pricing/builder:1": { group: "Pricing" },
  "kez:/billing/pricing/plans:1": { title: "Plan card, most chosen", group: "Pricing" },
  "kez:/account/plans:1": { title: "Your plan", group: "Pricing" },
  "kez:/account/plans:3": { title: "Compare plans", group: "Pricing" },
  "kez:/account/integrations:0": { title: "Integrations", group: "Settings" },
  "kez:/team/teams:0": { title: "Teams", group: "Tables" },
  "kez:/energy/agreements/agr_528:0": { title: "Agreement", group: "Content" },
  "midone:/files:1": { title: "All files", group: "Files" },
  "midone:/:0": { group: "Stats" },
  "midone:/dashboards/finance:0": { group: "Stats" },
  "midone:/dashboards/projects:0": { group: "Stats" },
  "midone:/pos:0": { group: "Commerce" },
  "midone:/calendar:0": { group: "Calendars and schedules" },
  "midone:/blog/article:0": { title: "Article", group: "Content" },
  "midone:/posts/new:0": { title: "Post editor", group: "Content" },
  "midone:/pricing/plans:0": { title: "Plans", group: "Pricing" },
  "midone:/invoice/classic:0": { title: "Invoice, classic", group: "Billing and invoices" },
  "midone:/invoice/detailed:0": { title: "Invoice, detailed", group: "Billing and invoices" },
  "midone:/wizard/steps:0": { title: "Setup wizard, steps", group: "Onboarding" },
  "midone:/wizard/split:0": { title: "Setup wizard, split", group: "Onboarding" },
  "midone:/wizard/compact:0": { title: "Setup wizard, compact", group: "Onboarding" },
  "midone:/records/form:0": { group: "Forms" },
  "midone:/:1": { group: "Charts" },
  "midone:/dashboards/sales:1": { group: "Commerce" },
  "midone:/sellers/profile:1": { group: "Commerce" },
  "midone:/sellers/profile:4": { group: "Lists" },
  "midone:/categories:0": { group: "Commerce" },
  "midone:/users/cards:1": { group: "Profiles and teams" },
  "midone:/posts/new:1": { group: "Forms" },
  "midone:/products/grid:0": { title: "Product grid", group: "Commerce" },
  "midone:/pricing/plans:2": { group: "Pricing" },
  "midone:/pricing/plans:3": { group: "Pricing" },
  "midone:/pricing/plans:4": { group: "Pricing" },
  "midone:/users/list:2": { group: "Settings" },
  "midone:/reviews:2": { group: "Commerce" },
  "midone:/files:3": { group: "Files" },
  "midone:/records/form:4": { group: "Forms" },
  "midone:/login:page": { title: "Sign in" },
  "midone:/register:page": { title: "Sign up" },
  "midone:/404:page": { title: "Not found" },
  "kez:/login:page": { title: "Sign in" },
  "kez:/register:page": { title: "Sign up" },
  "kez:/forgot-password:page": { title: "Forgot password" },
  "kez:/reset-password:page": { title: "Reset password" },
  "kez:/two-factor:page": { title: "Two-factor code" },
  "kez:/404:page": { title: "Not found" },
  "kez:/500:page": { title: "Server error" },
  "kez:/energy/leads/led_127:1": { group: "Lists" },
  "kez:/billing/subscriptions/sub_2001:0": { group: "Billing and invoices" },
  "kez:/billing/credits:0": { title: "Credits stats", group: "Stats" },
  "kez:/billing/credits:1": { title: "Credits and adjustments", group: "Tables" },
  "kez:/billing/invoices:0": { title: "Invoices", group: "Tables" },
  "kez:/billing/payments:0": { title: "Payments", group: "Tables" },
  "kez:/energy/invoices:0": { title: "Invoices stats", group: "Stats" },
  "kez:/energy/invoices:1": { title: "Invoices", group: "Tables" },
  "kez:/account/security/log:0": { title: "Sign-in history", group: "Tables" },
  "kez:/team/import:0": { title: "Import people from a file", group: "Forms" },
  "kez:/resources:2": { group: "Charts" },
  "kez:/energy:2": { group: "Charts" },
  "kez:/billing/help:0": { title: "Help topic" },
  // Rocketman: Overview 2 repeats Overview 1's side cards; crumb titles read as one word.
  "rocketman:/:0": { group: "Stats" },
  "rocketman:/:1": { group: "Charts" },
  "rocketman:/:3": { group: "Stats" },
  "rocketman:/:5": { group: "Charts" },
  "rocketman:/dashboards/overview-2:0": { title: "Net sales report", group: "Stats" },
  "rocketman:/dashboards/overview-2:1": { skip: true },
  "rocketman:/dashboards/overview-2:2": { group: "Charts" },
  "rocketman:/dashboards/overview-2:3": { title: "Sales by category", group: "Charts" },
  "rocketman:/dashboards/overview-2:4": { skip: true },
  "rocketman:/dashboards/overview-2:5": { skip: true },
  "rocketman:/dashboards/overview-2:6": { skip: true },
  "rocketman:/faq:0": { title: "FAQ", group: "Help" },
  "rocketman:/dashboards/overview-2:7": { skip: true },
  "rocketman:/dashboards/overview-2:8": { skip: true },
  "rocketman:/calendar:0": { title: "Upcoming events" },
  "rocketman:/calendar:1": { title: "Calendar" },
  "rocketman:/timeline:0": { title: "Activity timeline", group: "Lists" },
  "rocketman:/inbox:0": { title: "Inbox" },
  "rocketman:/inbox/detail:0": { title: "Email message", group: "Messaging" },
  "rocketman:/inbox/compose:0": { title: "New email", group: "Messaging" },
  "rocketman:/products/detail:0": { title: "Product", group: "Commerce" },
  "rocketman:/products/detail:1": { title: "Product, last 30 days", group: "Stats" },
  "rocketman:/products/detail:3": { title: "Stock by place", group: "Commerce" },
  "rocketman:/orders/detail:0": { title: "Order", group: "Commerce" },
  "rocketman:/orders/detail:1": { title: "Order history", group: "Commerce" },
  "rocketman:/orders/detail:2": { title: "Order details", group: "Commerce" },
  "rocketman:/invoice:0": { title: "Invoice", group: "Billing and invoices" },
  "rocketman:/files:0": { group: "Files" },
  "rocketman:/pricing:0": { skip: true },
  "rocketman:/pricing:1": { title: "Plan card, most popular", group: "Pricing" },
  "rocketman:/pricing:2": { skip: true },
  "rocketman:/pricing:3": { title: "Pricing questions", group: "Help" },
  "rocketman:/crud/form:0": { title: "New customer", group: "Forms" },
  "rocketman:/wizards/layout-1:0": { title: "Setup wizard, stepper", group: "Onboarding" },
  "rocketman:/wizards/layout-2:0": { title: "Setup wizard, side steps", group: "Onboarding" },
  "rocketman:/wizards/layout-3:0": { title: "Setup wizard, progress bar", group: "Onboarding" },
  "rocketman:/login:page": { title: "Sign in" },
  "rocketman:/register:page": { title: "Sign up" },
  "rocketman:/404:page": { title: "Not found" },
};

/** The first rule a block meets names its group. */
function groupOf(source, path, b) {
  const t = b.title.toLowerCase();
  const p = path;
  if (/^\/(login|register|forgot-password|reset-password|two-factor)$/.test(p)) return "Sign in";
  if (/^\/(404|500)$/.test(p)) return "Errors";
  if (/^from .+ to /.test(t)) return "Illustrations";
  if (/more steps to|^getting started$/.test(t) && !p.includes("/help")) return "Onboarding";
  if (p.includes("/help") || p.startsWith("/faq") || /still stuck|ask the team|reach us|your requests|questions/.test(t)) return "Help";
  if (b.map) return "Maps";
  if (/^\/(inbox|chat)$/.test(p) || /discussion|comments/.test(t)) return "Messaging";
  if (/calendar|schedule|timeline|planning|availability|\/leave/.test(p) || /schedule|timeline|crews|who's away|who can work|bookings|coming up|today$|december|^thursday|this week's tasks|next 12 weeks|hours by week/.test(t)) return "Calendars and schedules";
  if (/^\/(account|profile|team\/import)/.test(p) && source === "kez") return "Settings";
  if (/settings$/.test(p) || /^\/account\//.test(p)) return "Settings";
  if (/invoice|payment|payout|bills|credit|card$|transfer/.test(t) || /\/invoice|\/payments|\/credits/.test(p)) return "Billing and invoices";
  if (/plan|pricing|compare/.test(t) && /pricing|plans/.test(p)) return "Pricing";
  if (b.table && b.rows >= 3) return "Tables";
  if (b.inputs >= 2) return "Forms";
  if (b.chart || /report|revenue|by month|per day|movements|mix|performance|hours$|cost|week by week|month by month|capacity|cash flow|overtime|by channel|by status|by role|peak|ratings|by plan|sold and|where leads|lost|late starts|days away|reads|by rating|busiest|this period|team hours|her hours|utilization/.test(t)) return "Charts";
  if (!b.title && b.height <= 160) return "Stats";
  if (/overview|general report|this month|budgets|daily goal|streak|reviews$|sellers$|categories$|help centre|^order #|^profile$|^seller profile$|^coffee club$/.test(t)) return t.startsWith("order #") ? "Commerce" : /profile/.test(t) ? "Profiles and teams" : "Stats";
  if (b.progress || /progress|milestones|goals|checklist|steps|sign-off|inspection|underway|working on|pipeline|stages|ready to publish/.test(t)) return "Progress";
  if (/\/files/.test(p) || /files|uploads|documents|picture/.test(t)) return "Files";
  if (/^\/(blog|posts)/.test(p)) return "Content";
  if (/^\/(users|profile|people|company|team|sellers\/profile|resources\/people|workforce\/teams|workforce\/employees)/.test(p) || /team|members|people|writers|owner|contact|customer$|for$|works with|leads$|about/.test(t)) return "Profiles and teams";
  if (/^\/(products|pos|orders|categories|reviews|sellers)/.test(p) || /items|stock|sizes|preview|best sellers|menu|dishes|systems|parts/.test(t)) return "Commerce";
  return "Lists";
}

/** Repeats: cards that are the same thing on another page, or the same card again. */
function repeatOf(source, path, b, seen) {
  // Kez's people, plans and help pages repeat one card: one of each.
  if (source === "kez" && path === "/people" && b.index > 0) return true;
  if (source === "kez" && path === "/billing/pricing/plans" && b.index !== 1) return true;
  if (source === "kez" && path === "/account/plans" && b.index === 0) return true;
  if (source === "kez" && path === "/account/plans" && b.index === 2) return true;
  if (source === "kez" && path.endsWith("/help") && !path.startsWith("/billing")) return true;
  if (source === "midone" && /^\/profile\/(projects|activity)$/.test(path) && b.index === 0) return true;
  if (source === "midone" && path === "/users/cards" && b.index === 0) return false;
  // The same title, size and contents somewhere else in the same template.
  const sig = `${source}|${b.title}|${Math.round(b.width / 20)}|${Math.round(b.height / 20)}|${b.table}|${b.chart}|${b.inputs}`;
  if (b.title && seen.has(sig)) return true;
  seen.add(sig);
  return false;
}

/** A name for a card without a heading: its page's. */
function titleOf(source, path, pageTitle, b, group) {
  if (b.title) return b.title.replace(/(Most chosen|Your plan)$/, "").trim();
  if (group === "Stats") return `${pageTitle} stats`;
  if (group === "Tables") return pageTitle;
  return pageTitle;
}

const slugify = (s) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const blocks = [];
const seen = new Set();
const slugs = new Set();
for (const page of raw) {
  const { source, path } = page;
  const pageTitle = source === "midone" ? (MIDONE_PAGES[path] ?? page.pageTitle) : page.pageTitle;
  // A page without cards is one block: the page.
  const cards = page.blocks.length ? page.blocks : [{ index: "page", title: pageTitle, width: 1440, height: 900, table: 0, rows: 0, chart: 0, map: 0, inputs: 0, checks: 0, avatars: 0, images: 0, progress: 0, svgs: 0 }];
  for (const b of cards) {
    const key = keyOf(source, path, b.index);
    const o = OVERRIDES[key] ?? {};
    if (o.skip || (!o.title && !o.group && repeatOf(source, path, b, seen))) continue;
    const group = o.group ?? groupOf(source, path, b);
    const title = o.title ?? titleOf(source, path, pageTitle, b, group);
    let slug = `${source}-${slugify(title)}`;
    if (slugs.has(slug)) slug = `${source}-${slugify(title)}-${slugify(path.split("/").filter(Boolean).join("-") || "home")}`;
    for (let n = 2; slugs.has(slug); n++) slug = `${slug.replace(/-\d+$/, "")}-${n}`;
    slugs.add(slug);
    blocks.push({
      slug,
      source,
      path,
      index: b.index,
      title,
      group,
      place: placeOf(source, path),
      page: pageTitle,
      wide: b.width > 900,
      // Its width on the page, at 1440: its picture is taken at that width.
      width: b.index === "page" ? 1280 : b.width,
      height: b.index === "page" ? 900 : b.height,
    });
  }
}

const order = new Map(GROUPS.map(([g], i) => [g, i]));
blocks.sort((a, b) => order.get(a.group) - order.get(b.group));
writeFileSync(join(ROOT, "site/lib/template-blocks.json"), JSON.stringify({ groups: GROUPS, blocks }, null, 1) + "\n");
const count = {};
for (const b of blocks) count[b.group] = (count[b.group] ?? 0) + 1;
console.log(blocks.length, "blocks");
console.log(count);
