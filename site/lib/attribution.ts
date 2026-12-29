// Where a buyer first came from, carried into the Polar checkout so a sale can be traced to its
// source (the user's call, 30-12-2026: the first sale could only be traced by matching IPs in the
// nginx log, and Polar often sees an IPv6 address where the site saw an IPv4 one).
//
// The first visit that brings a source is kept in this browser for 90 days. Polar stores the
// utm_* and reference_id query parameters of a checkout link in the checkout's metadata
// (checked 30-12-2026), so every link to buy.polar.sh gets them appended:
//   utm_source   the site they came from (threads, google, themeforest, ...) or "direct"
//   utm_medium   social, search, marketplace, referral, ai or none, unless the link said one
//   utm_campaign the incoming utm_campaign, when there was one
//   utm_content  the first page they landed on
//   reference_id the day of that first visit and the device, e.g. "2026-12-28 desktop"
//
// Visitors often meet a demo first (demo.midone-ui.com, often inside ThemeForest's preview
// frame) and come here from its claim card: that card passes the demo's own referrer as `ref`
// (public/embed/claim.js), so the source isn't lost as "demo.midone-ui.com".

const KEY = "midone-source";
const DAYS = 90;
const OWN = /(^|\.)midone-ui\.com$/;

type Source = { source: string; medium: string; campaign?: string; landing: string; date: string; device: string };

const SITES: [RegExp, string, string][] = [
  [/(^|\.)threads\.(net|com)$/, "threads", "social"],
  [/(^|\.)(facebook|fb|instagram)\.com$/, "facebook", "social"],
  [/(^|\.)(x|twitter)\.com$|^t\.co$/, "x", "social"],
  [/(^|\.)reddit\.com$/, "reddit", "social"],
  [/(^|\.)linkedin\.com$|^lnkd\.in$/, "linkedin", "social"],
  [/(^|\.)youtube\.com$/, "youtube", "social"],
  [/(^|\.)(themeforest\.net|envato\.com|codecanyon\.net)$/, "themeforest", "marketplace"],
  [/(^|\.)google\.[a-z.]+$/, "google", "search"],
  [/(^|\.)bing\.com$/, "bing", "search"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo", "search"],
  [/(^|\.)search\.brave\.com$/, "brave", "search"],
  [/(^|\.)yandex\.[a-z.]+$/, "yandex", "search"],
  [/(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|meta\.ai)$/, "ai", "ai"],
  [/(^|\.)github\.com$/, "github", "referral"],
];

/** A referrer's host as a source and medium; null for this site and its demos. */
function classify(referrer: string): [string, string] | null {
  let host = "";
  try {
    host = new URL(referrer).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
  if (!host || OWN.test(host)) return null;
  // l.threads.com, lm.facebook.com and the like: the redirector's site.
  const match = SITES.find(([pattern]) => pattern.test(host));
  if (match) return [match[1], match[2]];
  return [host, "referral"];
}

function read(): Source | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as Source & { at?: number };
    if (!saved.at || Date.now() - saved.at > DAYS * 864e5) return null;
    return saved;
  } catch {
    return null;
  }
}

function write(source: Source) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...source, at: Date.now() }));
  } catch {
    // Storage blocked: the source still goes on this page's checkout links.
  }
}

/** This visit's source, from utm_* on the address, the claim card's `ref`, or the referrer. */
function current(): Source | null {
  const query = new URLSearchParams(location.search);
  const device = /Mobi|Android|iPhone|iPad/.test(navigator.userAgent) ? "mobile" : "desktop";
  const date = new Date().toISOString().slice(0, 10);
  const landing = location.pathname;
  const utm = query.get("utm_source");
  if (utm) {
    return { source: utm.slice(0, 60), medium: (query.get("utm_medium") || "referral").slice(0, 60), campaign: query.get("utm_campaign")?.slice(0, 60) || undefined, landing, date, device };
  }
  const found = classify(query.get("ref") || "") || classify(document.referrer);
  if (found) return { source: found[0], medium: found[1], landing, date, device };
  return null;
}

export function initAttribution() {
  let first = read();
  if (!first) {
    const now = current();
    // A visit with no source counts as direct, but a later one that brings a source may still
    // replace it: "direct" is often a link pasted in a chat or opened from an app.
    first = now ?? { source: "direct", medium: "none", landing: location.pathname, date: new Date().toISOString().slice(0, 10), device: /Mobi|Android|iPhone|iPad/.test(navigator.userAgent) ? "mobile" : "desktop" };
    if (now) write(first);
  }

  for (const a of document.querySelectorAll<HTMLAnchorElement>('a[href^="https://buy.polar.sh/"]')) {
    const url = new URL(a.href);
    url.searchParams.set("utm_source", first.source);
    url.searchParams.set("utm_medium", first.medium);
    if (first.campaign) url.searchParams.set("utm_campaign", first.campaign);
    url.searchParams.set("utm_content", first.landing.slice(0, 120));
    url.searchParams.set("reference_id", `${first.date} ${first.device}`);
    a.href = url.href;
  }
}
