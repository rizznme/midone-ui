// A template block on its own, for the blocks gallery on midone-ui.com: added to every page of
// demo.midone-ui.com (scripts/server/nginx-demo-blocks.conf), it does nothing unless the address
// asks for a block:
//
//   https://demo.midone-ui.com/react/orders?__block=2&__look=dark
//
// Then the page shows only its block number 2 (counted as find() counts them), live, with no
// ground of its own (the frame's surroundings show through), at the frame's full width, and tells the page around the frame its height
// (postMessage { source: "midone-block", ... }). The template's code is not changed: the page
// renders as usual and everything that is not the block, or around it, is hidden.
//
// A block is a card: a top-level Midone UI Box ([data-midone="box"]) in the page, as both the
// Midone templates and Kez build every card. A page with no card (sign-in, an error) is one
// block, the page itself (__block=page).
//
// __look sets the template's own look before it draws (light or dark; Kez also cosmic): it is
// written where the template reads it, and the page loads again once if that changed.
(function () {
  "use strict";

  /** The page's blocks, in reading order. */
  function find() {
    return Array.from(document.querySelectorAll('[data-midone="box"]')).filter(function (el) {
      if (el.parentElement && el.parentElement.closest('[data-midone="box"]')) return false;
      if (el.closest('[role="dialog"], [role="menu"], [data-part="positioner"]')) return false;
      var r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
  }

  /** What the extractor reads of each block: its title and size. */
  function describe() {
    return find().map(function (el, index) {
      var heading = el.querySelector("h1, h2, h3");
      var r = el.getBoundingClientRect();
      return { index: index, title: heading ? heading.textContent.trim().replace(/\s+/g, " ") : "", width: Math.round(r.width), height: Math.round(r.height) };
    });
  }
  window.MidoneBlocks = { find: find, describe: describe };

  var params = new URLSearchParams(location.search);
  var wanted = params.get("__block");
  if (wanted === null) return;
  var look = params.get("__look");
  // The room around the block inside the frame (24 px), or none when the page around the frame gives it.
  var pad = Math.max(0, Number(params.get("__pad") ?? 24) || 0);

  // The look, where each template keeps it; Kez's first-visit tours stay closed in a frame.
  var writes = {};
  var kez = /^\/(billing|workforce|energy|resources|crm|inventory|mail|calendar|chat|todo|retail|realestate|account|team|people|company|projects|activity|profile|login|register|forgot-password|reset-password|two-factor|404|500)(\/|$)/.test(location.pathname);
  if (kez) {
    if (look) writes["kez-theme"] = look;
    ["billing", "workforce", "energy", "resources", "crm", "inventory", "mail", "calendar", "chat", "todo", "retail", "realestate"].forEach(function (app) { writes["kez.tour." + app] = "1"; });
  } else if (/^\/rocketman\//.test(location.pathname)) {
    // Rocketman keeps its own key (src/js/appearance.js).
    if (look) writes["rocketman-dark"] = look === "dark" ? "1" : "0";
  } else if (/^\/bryo\//.test(location.pathname)) {
    // Bryo keeps its whole look in one JSON key (src/lib/appearance.ts): only the theme changes.
    if (look) {
      var saved = {};
      try { saved = JSON.parse(localStorage.getItem("bryo.appearance") || "{}") || {}; } catch (e) {}
      saved.theme = look === "dark" ? "dark" : "light";
      writes["bryo.appearance"] = JSON.stringify(saved);
    }
  } else if (/^\/tailwise\//.test(location.pathname)) {
    // Tailwise keeps its own key (its appearance module).
    if (look) writes["tailwise-dark"] = look === "dark" ? "1" : "0";
  } else if (look) {
    writes["midone-dark"] = look === "dark" ? "1" : "0";
  }
  try {
    var changed = Object.keys(writes).filter(function (k) { return localStorage.getItem(k) !== writes[k]; });
    // Once per address: the gallery's frames share this tab's sessionStorage, each its own key.
    var once = "__block-reloaded:" + location.pathname + location.search;
    if (changed.length) {
      changed.forEach(function (k) { localStorage.setItem(k, writes[k]); });
      if (!sessionStorage.getItem(once)) {
        sessionStorage.setItem(once, "1");
        location.reload();
        return;
      }
    }
    sessionStorage.removeItem(once);
  } catch (e) {
    // No storage: the page's own look.
  }

  var style = document.createElement("style");
  style.textContent = [
    "html[data-block-frame], html[data-block-frame] body { height: auto !important; min-height: 0 !important; overflow: auto !important; }",
    // No ground: the block sits on whatever is around the frame (the gallery's own ground).
    "html[data-block-frame] { background: transparent !important; background-image: none !important; }",
    "html[data-block-frame] body { margin: 0 !important; padding: " + pad + "px !important; background: transparent !important; background-image: none !important; }",
    "[data-block-hide] { display: none !important; }",
    // The ThemeForest buyers' corner card (claim.js) is the demo's, not the block's.
    "midone-claim { display: none !important; }",
    // Tailwise's round theme button is the demo's, not the block's.
    '[aria-label="Customize the theme"] { display: none !important; }',
    "[data-block-chain] { display: block !important; position: static !important; transform: none !important; translate: none !important; margin: 0 !important; padding: 0 !important; width: auto !important; max-width: none !important; min-width: 0 !important; height: auto !important; min-height: 0 !important; max-height: none !important; overflow: visible !important; border: 0 !important; border-radius: 0 !important; background: transparent !important; box-shadow: none !important; outline: 0 !important; contain: none !important; }",
    "[data-block-chain]::before, [data-block-chain]::after { display: none !important; }",
    "[data-block-target] { margin: 0 !important; width: auto !important; max-width: none !important; min-width: 0 !important; position: relative !important; transform: none !important; inset: auto !important; }",
  ].join("\n");

  /** The colour the block sits on in its page: the first opaque ground under it. */
  function groundOf(el) {
    for (var node = el.parentElement; node; node = node.parentElement) {
      var bg = getComputedStyle(node).backgroundColor;
      if (bg && bg !== "transparent" && !/rgba\(\s*0,\s*0,\s*0,\s*0\s*\)|\/\s*0\)$/.test(bg)) return bg;
    }
    return getComputedStyle(document.documentElement).backgroundColor || "#fff";
  }

  function isolate(target) {
    // A card's shell is often a see-through tint over its page's ground: the ground goes under the
    // card itself (its shell's colour as a layer over it), so the card reads as on its page, and
    // only the space around it is see-through.
    var ground = groundOf(target);
    var shell = getComputedStyle(target).backgroundColor;
    target.style.setProperty("background", "linear-gradient(" + shell + ", " + shell + "), " + ground, "important");
    document.head.appendChild(style);
    document.documentElement.setAttribute("data-block-frame", "");
    target.setAttribute("data-block-target", "");
    // Every node around the block stays as a plain box; everything beside them goes. The body's
    // own children beside the app go too, but not what opens later (menus, dialogs, toasts).
    var chain = [];
    for (var node = target; node.parentElement; node = node.parentElement) {
      var parent = node.parentElement;
      if (parent !== document.documentElement) chain.push(parent);
      Array.prototype.forEach.call(parent.children, function (sibling) {
        if (sibling !== node && sibling.tagName !== "SCRIPT" && sibling.tagName !== "STYLE" && sibling.tagName !== "TEMPLATE") sibling.setAttribute("data-block-hide", "");
      });
      if (parent === document.body) break;
    }
    chain.forEach(function (el) { if (el !== document.body) el.setAttribute("data-block-chain", ""); });
    // What the app draws later beside the block, inside the chain, goes as well.
    new MutationObserver(function (records) {
      records.forEach(function (rec) {
        if (rec.target === document.body || !rec.target.hasAttribute || !rec.target.hasAttribute("data-block-chain")) return;
        rec.addedNodes.forEach(function (n) {
          if (n.nodeType === 1 && !n.hasAttribute("data-block-chain") && !n.hasAttribute("data-block-target") && !n.contains(target)) n.setAttribute("data-block-hide", "");
        });
      });
    }).observe(document.body, { childList: true, subtree: true });
    // Its height, for the frame around it.
    var report = function () {
      var height = Math.ceil(target.getBoundingClientRect().height + pad * 2);
      window.parent.postMessage({ source: "midone-block", height: height, block: wanted, path: location.pathname }, "*");
    };
    if (window.ResizeObserver) new ResizeObserver(report).observe(target);
    report();
    window.scrollTo(0, 0);
  }

  function isolatePage() {
    // A page without cards: the whole page is the block, as it is, without the template's own
    // floating buttons.
    document.documentElement.setAttribute("data-block-page", "");
    document.head.appendChild(style);
    window.parent.postMessage({ source: "midone-block", height: document.documentElement.scrollHeight, block: "page", path: location.pathname }, "*");
  }

  // Wait for the app to draw: the cards stop changing for a moment, or a few seconds pass.
  var started = Date.now();
  var last = -1;
  var steady = 0;
  (function wait() {
    var blocks = find();
    if (blocks.length === last) steady++;
    else steady = 0;
    last = blocks.length;
    if (wanted === "page" || (blocks.length && steady >= 3) || Date.now() - started > 8000) {
      var index = Number(wanted);
      if (wanted !== "page" && blocks[index]) isolate(blocks[index]);
      else isolatePage();
      document.documentElement.setAttribute("data-block-ready", "");
      return;
    }
    setTimeout(wait, 150);
  })();
})();
