/*
 * The live demo's corner card for ThemeForest buyers: "Bought Midone on ThemeForest? Get the
 * GitHub repository." It links to midone-ui.com/templates/claim/, where the claim happens.
 *
 * One file for every demo (Vue, React, Svelte, HTML, Laravel): nginx on demo.midone-ui.com
 * adds <script src="https://midone-ui.com/embed/claim.js" defer> to each page it serves, so
 * the demos' own code (and what buyers download) never carries it. Change it here, deploy the
 * site, and every demo has the new version.
 *
 * It shows on the demo itself and inside ThemeForest's live preview frame (opening the claim
 * page in a new tab there), never inside midone-ui.com's own previews.
 *
 * Drawn in a shadow root so the demo's styles and the card's never touch. It shows on every
 * page load: closing it hides it on that page only (the user's choice, 19-12-2026, after a
 * 30-day "closed" memory kept it hidden inside ThemeForest's preview).
 */
(() => {
  const CLAIM_URL = "https://midone-ui.com/templates/claim/";

  // In a frame: show it on ThemeForest's live preview (where most visitors see the demo), but
  // not in midone-ui.com's own previews of a demo page. ancestorOrigins is Chromium and
  // Safari; Firefox falls back to the referrer.
  if (window.top !== window.self) {
    const ancestors = location.ancestorOrigins ? Array.from(location.ancestorOrigins) : [document.referrer];
    if (ancestors.some((origin) => /^https?:\/\/(www\.)?midone-ui\.com/.test(origin))) return;
  }
  const framed = window.top !== window.self;
  if (document.querySelector("midone-claim")) return;

  const host = document.createElement("midone-claim");
  const root = host.attachShadow({ mode: "closed" });
  const link = new URL(CLAIM_URL);
  link.searchParams.set("from", location.href);
  // Where the demo was opened from (ThemeForest's preview, Google, Threads...), so midone-ui.com
  // can carry it into a checkout (site/lib/attribution.ts). The demo's own pages don't count.
  // Kept for the tab: the HTML and Laravel demos load a new page on every click, and from then on
  // the referrer is the demo itself.
  let came = document.referrer;
  const outside = came && !/^https?:\/\/([a-z0-9-]+\.)*midone-ui\.com(\/|$)/.test(came);
  try {
    if (outside) sessionStorage.setItem("midone-ref", came);
    else came = sessionStorage.getItem("midone-ref") || "";
  } catch {
    if (!outside) came = "";
  }
  if (came) link.searchParams.set("ref", came);

  root.innerHTML = `
    <style>
      :host { all: initial; }
      .card {
        --bg: #ffffff; --fg: #0f172a; --muted: #64748b; --line: rgba(15, 23, 42, 0.1);
        --button: #0f172a; --button-fg: #ffffff;
        /* Above the demo's Customize pill (fixed, 20px from the corner, 40px tall), right
           edges lined up, so that button stays in view and clickable. */
        position: fixed; right: 20px; bottom: 76px; z-index: 2147483000;
        box-sizing: border-box; width: min(340px, calc(100vw - 32px));
        padding: 16px 16px 16px 18px; border-radius: 14px;
        background: var(--bg); color: var(--fg); border: 1px solid var(--line);
        box-shadow: 0 1px 2px rgba(15, 23, 42, 0.06), 0 12px 32px -8px rgba(15, 23, 42, 0.22);
        font: 14px/1.45 ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
        opacity: 0; transform: translateY(8px);
        transition: opacity 220ms ease-out, transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .card.dark {
        --bg: #111827; --fg: #f1f5f9; --muted: #94a3b8; --line: rgba(255, 255, 255, 0.1);
        --button: #f1f5f9; --button-fg: #0f172a;
        box-shadow: 0 12px 32px -8px rgba(0, 0, 0, 0.6);
      }
      .card.shown { opacity: 1; transform: none; }
      @media (prefers-reduced-motion: reduce) { .card { transition: opacity 120ms linear; transform: none; } }
      @media (max-width: 480px) { .card { right: 20px; left: 16px; bottom: 76px; width: auto; } }
      .title { margin: 0 28px 4px 0; font-weight: 600; font-size: 14px; }
      .text { margin: 0; color: var(--muted); }
      .actions { display: flex; gap: 8px; margin-top: 12px; }
      a.get {
        display: inline-flex; align-items: center; height: 34px; padding: 0 14px; border-radius: 9px;
        background: var(--button); color: var(--button-fg); font-weight: 500; text-decoration: none;
      }
      a.get:hover { opacity: 0.9; }
      button.later {
        height: 34px; padding: 0 10px; border: 0; border-radius: 9px; background: transparent;
        color: var(--muted); font: inherit; cursor: pointer;
      }
      button.later:hover { color: var(--fg); }
      button.close {
        position: absolute; top: 8px; right: 8px; width: 28px; height: 28px; border: 0; border-radius: 8px;
        background: transparent; color: var(--muted); cursor: pointer; display: grid; place-items: center;
      }
      button.close:hover { color: var(--fg); background: var(--line); }
      a:focus-visible, button:focus-visible { outline: 2px solid #3b82f6; outline-offset: 2px; }
    </style>
    <aside class="card" role="complementary" aria-label="Midone for ThemeForest buyers">
      <button class="close" type="button" aria-label="Close">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
      <p class="title">Bought Midone on ThemeForest?</p>
      <p class="text">Get your template's private GitHub repository too, with each update the day it ships.</p>
      <div class="actions">
        <a class="get" href="${link.href}" ${framed ? 'target="_blank" rel="noopener"' : ""}>Get the repository</a>
        <button class="later" type="button">Not now</button>
      </div>
    </aside>`;

  const card = root.querySelector(".card");
  const dark = () =>
    document.documentElement.classList.contains("dark") ||
    document.documentElement.dataset.theme === "dark" ||
    (!document.documentElement.classList.contains("light") && matchMedia("(prefers-color-scheme: dark)").matches);
  const paint = () => card.classList.toggle("dark", dark());
  paint();
  // The demos switch dark mode with a class on <html>; follow it while the card is up.
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });

  const close = () => {
    card.classList.remove("shown");
    setTimeout(() => host.remove(), 250);
  };
  root.querySelector(".close").addEventListener("click", close);
  root.querySelector(".later").addEventListener("click", close);

  const mount = () => {
    document.body.appendChild(host);
    // A moment after the page, so it reads as an addition to the demo, not part of loading it.
    setTimeout(() => requestAnimationFrame(() => card.classList.add("shown")), 1000);
  };
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount, { once: true });
})();
