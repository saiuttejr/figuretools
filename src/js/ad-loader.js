/**
 * Ad Loader — IntersectionObserver-based lazy loader for ad slots.
 * Only activates when AdSense script is loaded (window.adsbygoogle exists).
 * Skips slots in embed mode (.is-embed on <html>).
 */
(function () {
  "use strict";

  if (document.documentElement.classList.contains("is-embed")) return;
  if (typeof window.adsbygoogle === "undefined") return;

  var AD_FORMATS = {
    "responsive":    { format: "auto", fullWidthResponsive: "true" },
    "leaderboard":   { format: "horizontal" },
    "medium-rect":   { format: "rectangle" },
    "mobile-banner": { format: "auto", fullWidthResponsive: "true" }
  };

  var REFRESH_COOLDOWN = 30000; // 30s per slot (AdSense policy)
  var _lastRefresh = {};

  function loadSlot(slot) {
    if (slot.getAttribute("data-ad-loaded") === "true") return;

    var size = slot.getAttribute("data-ad-size") || "responsive";
    var config = AD_FORMATS[size] || AD_FORMATS["responsive"];
    var client = document.querySelector('meta[name="google-adsense-account"]');
    if (!client) return;

    var ins = document.createElement("ins");
    ins.className = "adsbygoogle";
    ins.style.display = "block";
    ins.setAttribute("data-ad-client", client.getAttribute("content"));
    ins.setAttribute("data-ad-format", config.format);
    if (config.fullWidthResponsive) {
      ins.setAttribute("data-full-width-responsive", config.fullWidthResponsive);
    }

    slot.appendChild(ins);

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) { /* AdSense error — silently ignore */ }

    slot.setAttribute("data-ad-loaded", "true");
  }

  /** Refresh a single already-loaded slot (for vs-mode toggle) */
  function refreshSlot(slot) {
    var pos = slot.getAttribute("data-ad-position") || "unknown";
    var now = Date.now();
    if (_lastRefresh[pos] && (now - _lastRefresh[pos]) < REFRESH_COOLDOWN) return;
    _lastRefresh[pos] = now;

    var old = slot.querySelector(".adsbygoogle");
    if (old) old.remove();
    slot.removeAttribute("data-ad-loaded");
    loadSlot(slot);
  }

  // Observe all .ad-slot elements
  var slots = document.querySelectorAll(".ad-slot");
  if (!slots.length) return;

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          loadSlot(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "200px" });

    slots.forEach(function (slot) { observer.observe(slot); });
  } else {
    // Fallback: load all immediately
    slots.forEach(loadSlot);
  }

  // Expose refresh for vs-mode toggle
  window.FT_AD_REFRESH = refreshSlot;
})();
