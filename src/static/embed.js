/**
 * figuretools.com — Embeddable calculator loader
 *
 * Usage:
 *   <div data-figuretools="income-tax-calculator" data-category="finance"></div>
 *   <script src="https://figuretools.com/embed.js" defer></script>
 *
 * Optional attributes:
 *   data-height="600"   — initial iframe height in px (default: 700)
 *   data-category        — tool category (default: "finance")
 *   data-utm-source      — UTM source (default: "embed")
 *   data-utm-medium      — UTM medium (default: "iframe")
 *   data-utm-campaign    — UTM campaign (optional)
 */
(function () {
  "use strict";

  var BASE = "https://figuretools.com";

  function init() {
    var slots = document.querySelectorAll("[data-figuretools]");
    for (var i = 0; i < slots.length; i++) {
      mount(slots[i]);
    }
  }

  function mount(el) {
    if (el.getAttribute("data-ft-mounted")) return;
    el.setAttribute("data-ft-mounted", "1");

    var tool = el.getAttribute("data-figuretools");
    var category = el.getAttribute("data-category") || "finance";
    var height = parseInt(el.getAttribute("data-height"), 10) || 700;

    // UTM passthrough
    var utmSource = el.getAttribute("data-utm-source") || "embed";
    var utmMedium = el.getAttribute("data-utm-medium") || "iframe";
    var utmCampaign = el.getAttribute("data-utm-campaign") || "";
    var utmParams = "utm_source=" + encodeURIComponent(utmSource) +
      "&utm_medium=" + encodeURIComponent(utmMedium);
    if (utmCampaign) utmParams += "&utm_campaign=" + encodeURIComponent(utmCampaign);

    var iframe = document.createElement("iframe");
    iframe.src = BASE + "/" + category + "/" + tool + "/?embed=1&" + utmParams;
    iframe.style.cssText = "width:100%;border:none;overflow:hidden;";
    iframe.style.height = height + "px";
    iframe.setAttribute("title", tool.replace(/-/g, " "));
    iframe.setAttribute("loading", "lazy");
    iframe.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-popups");
    el.appendChild(iframe);

    // Listen for messages from the iframe
    window.addEventListener("message", function (e) {
      if (!e.data || e.source !== iframe.contentWindow) return;

      // Auto-resize
      if (e.data.type === "figuretools:resize") {
        var h = parseInt(e.data.height, 10);
        if (h > 0) iframe.style.height = h + "px";
      }

      // Event forwarding — relay calculator events to host's Plausible
      if (e.data.type === "figuretools:event" && e.data.event) {
        if (typeof window.plausible === "function") {
          var props = e.data.props || {};
          props.embed = "true";
          window.plausible(e.data.event, { props: props });
        }
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
