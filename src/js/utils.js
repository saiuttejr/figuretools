/**
 * Shared utilities for figuretools.com
 * Formatting, input handling, URL state, validation
 *
 * All functions are organised under the FT namespace and also
 * aliased on window for backward compatibility with existing tools.
 */
(function (root) {
  "use strict";

  var FT = root.FT || {};

  // ── Dev helpers ──────────────────────────────
  var _DEV = root.location && root.location.hostname === "localhost";

  var _resultsRevealed = false;

  function _warn(msg) {
    if (_DEV && typeof console !== "undefined") console.warn("[FT] " + msg);
  }

  // ── Formatting ───────────────────────────────

  /** Format a number as Indian currency string (no symbol) */
  function formatINR(num) {
    if (num == null || isNaN(num)) return "0";
    var n = Math.round(Number(num));
    return n.toLocaleString("en-IN");
  }

  /** Format number with the active currency symbol (defaults to ₹).
   *  Backward-compatible: when the currency module is at its INR default
   *  this returns the original "₹" + formatINR(n) string the tests expect. */
  function formatCurrency(num) {
    var cur = FT.currency && FT.currency.getCurrency ? FT.currency.getCurrency() : "INR";
    if (cur === "INR") return "₹" + formatINR(num);
    return FT.currency.format(num);
  }

  /** Format a number with commas (Indian grouping) */
  function formatNumber(num, decimals) {
    decimals = decimals || 0;
    if (num == null || isNaN(num)) return "0";
    return Number(num).toLocaleString("en-IN", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }

  // ── DOM helpers ──────────────────────────────

  /** Parse a numeric value from an input element, return 0 if missing/invalid */
  function getNum(id) {
    var el = document.getElementById(id);
    if (!el) { _warn("getNum: element #" + id + " not found"); return 0; }
    var num = parseFloat(el.value);
    return isNaN(num) ? 0 : num;
  }

  /** Get string value from input/select */
  function getVal(id) {
    var el = document.getElementById(id);
    if (!el) { _warn("getVal: element #" + id + " not found"); return ""; }
    return el.value;
  }

  /** Set result text content safely (no innerHTML — XSS safe) */
  function setResult(id, text) {
    var el = document.getElementById(id);
    if (!el) { _warn("setResult: element #" + id + " not found"); return; }
    el.textContent = String(text);
    if (el.classList.contains("result-value")) {
      el.classList.remove("pop");
      void el.offsetWidth; // force reflow to re-trigger animation
      el.classList.add("pop");
    }
  }

  /**
   * Set the decision summary at #resultSummary with prescriptive styling.
   * Use this for opinionated recommendations (not just descriptions).
   * Supports a small subset of inline tags: <strong>, <em>. Plain text is escaped.
   * @param {string} html  Recommendation copy. <strong> and <em> are allowed; everything else is escaped.
   * @param {{tone?: 'good'|'warn'}} [opts]
   */
  function setDecisionSummary(html, opts) {
    var el = document.getElementById("resultSummary");
    if (!el) { _warn("setDecisionSummary: #resultSummary not found"); return; }
    var safe = String(html == null ? "" : html);
    if (safe === "") {
      el.textContent = "";
      el.classList.remove("result-summary--decision", "result-summary--warn");
      return;
    }
    // Escape, then re-allow <strong> and <em>
    safe = safe
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/&lt;(\/?)(strong|em)&gt;/g, "<$1$2>");
    el.innerHTML = safe;
    el.classList.add("result-summary--decision");
    el.classList.toggle("result-summary--warn", !!(opts && opts.tone === "warn"));
  }

  /** Show an element (remove .hidden class) */
  function show(id) {
    var el = typeof id === "string" ? document.getElementById(id) : id;
    if (el) {
      el.classList.remove("hidden");
      if (id === "results") showResults();
    }
  }

  /** Hide an element (add .hidden class) */
  function hide(id) {
    var el = typeof id === "string" ? document.getElementById(id) : id;
    if (el) el.classList.add("hidden");
  }

  // ── Validation ───────────────────────────────

  /**
   * Find the error element for a given input ID.
   * Supports both conventions: id + "-error" (kebab) and id + "Error" (camelCase).
   */
  function _findErrEl(id) {
    return document.getElementById(id + "-error") || document.getElementById(id + "Error");
  }

  /**
   * Validate a number input: non-empty, numeric, within optional bounds.
   *
   * Supports three call signatures for backward compatibility:
   *   validateNum("id", { min, max, required, msg })  — preferred
   *   validateNum("id", min, max)                      — legacy positional
   *   validateNum("id", "errElId", "message", min)     — legacy string
   */
  function validateNum(id, opts) {
    // Legacy: validateNum(id, min, max)
    if (typeof opts === "number") {
      opts = { min: opts, max: arguments[2] };
    }
    // Legacy: validateNum(id, "errElId", "message", min)
    else if (typeof opts === "string") {
      opts = { msg: arguments[2], min: arguments[3] };
    }
    opts = opts || {};
    var min = opts.min != null ? opts.min : -Infinity;
    var max = opts.max != null ? opts.max : Infinity;
    var required = opts.required != null ? opts.required : true;
    var customMsg = opts.msg || null;

    var el = document.getElementById(id);
    if (!el) { _warn("validateNum: element #" + id + " not found"); return false; }
    var val = el.value.trim();
    var errEl = _findErrEl(id);

    function showErr(msg) {
      el.classList.add("input-error");
      if (errEl) {
        errEl.textContent = customMsg || msg;
        errEl.classList.add("visible");
        errEl.setAttribute("role", "alert");
        el.setAttribute("aria-describedby", errEl.id);
        el.setAttribute("aria-invalid", "true");
      }
      // Auto-clear error when user starts typing (one-shot listener)
      if (!el._ftClearBound) {
        el._ftClearBound = true;
        el.addEventListener("input", function onInput() {
          clearErr();
          el._ftClearBound = false;
          el.removeEventListener("input", onInput);
        });
      }
    }
    function clearErr() {
      el.classList.remove("input-error");
      if (errEl) {
        errEl.classList.remove("visible");
        errEl.removeAttribute("role");
        el.removeAttribute("aria-describedby");
        el.removeAttribute("aria-invalid");
      }
    }

    if (required && val === "") { showErr("This field is required"); return false; }
    if (val === "" && !required) { clearErr(); return true; }

    var num = parseFloat(val);
    if (isNaN(num)) { showErr("Enter a valid number"); return false; }
    if (num < min) { showErr("Minimum value is " + min); return false; }
    if (num > max) { showErr("Maximum value is " + max); return false; }

    clearErr();
    return true;
  }

  /** Clear all validation errors in a form */
  function clearErrors(formId) {
    var form = document.getElementById(formId);
    if (!form) return;
    form.querySelectorAll(".input-error").forEach(function (el) {
      el.classList.remove("input-error");
      el.removeAttribute("aria-describedby");
      el.removeAttribute("aria-invalid");
    });
    form.querySelectorAll(".error-msg").forEach(function (el) {
      el.classList.remove("visible");
      el.removeAttribute("role");
    });
  }

  // ── URL state ────────────────────────────────

  /**
   * Build a shareable URL from current input values.
   * Reads all inputs/selects inside the given form ID.
   */
  function buildShareURL(formId) {
    var form = document.getElementById(formId);
    if (!form) return root.location.href;
    var params = new URLSearchParams();
    form.querySelectorAll("input, select").forEach(function (el) {
      if (el.id && el.value !== "") {
        params.set(el.id, el.value);
      }
    });
    return root.location.origin + root.location.pathname + "?" + params.toString();
  }

  /** Restore input values from URL query parameters (safe — uses .value setter, not innerHTML) */
  function restoreFromURL(formId) {
    var params = new URLSearchParams(root.location.search);
    if (params.toString() === "") return false;
    var form = document.getElementById(formId);
    if (!form) return false;
    var restored = false;
    params.forEach(function (value, key) {
      var el = document.getElementById(key);
      if (el && form.contains(el)) {
        // Sanitize: only allow expected characters for number/date/select inputs
        var sanitized = value.replace(/[<>"'&]/g, "");
        if (el.type === "number") {
          var num = parseFloat(sanitized);
          if (!isNaN(num)) { el.value = num; restored = true; }
        } else {
          el.value = sanitized;
          restored = true;
        }
      }
    });
    return restored;
  }

  // ── Initialisation helpers ───────────────────

  /** Set up share buttons (copy link + WhatsApp) */
  function initShareButtons(formId) {
    var copyBtn = document.getElementById("copyLinkBtn");
    var copyResultBtn = document.getElementById("copyResultBtn");
    var waBtn = document.getElementById("whatsappBtn");

    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var url = buildShareURL(formId);
        var orig = copyBtn.textContent;
        navigator.clipboard.writeText(url).then(function () {
          copyBtn.textContent = "✓ Copied!";
          setTimeout(function () { copyBtn.textContent = orig; }, 2000);
        }).catch(function () {
          copyBtn.textContent = "⚠ Failed";
          setTimeout(function () { copyBtn.textContent = orig; }, 2000);
        });
      });
    }

    if (copyResultBtn) {
      copyResultBtn.addEventListener("click", function () {
        var content = document.getElementById("resultsContent");
        if (!content) return;
        var text = content.innerText.trim();
        var h1 = document.querySelector("h1");
        var header = h1 ? h1.textContent + "\n" : "";
        var orig = copyResultBtn.textContent;
        navigator.clipboard.writeText(header + text).then(function () {
          copyResultBtn.textContent = "✓ Copied!";
          setTimeout(function () { copyResultBtn.textContent = orig; }, 2000);
        }).catch(function () {
          copyResultBtn.textContent = "⚠ Failed";
          setTimeout(function () { copyResultBtn.textContent = orig; }, 2000);
        });
      });
    }

    if (waBtn) {
      waBtn.addEventListener("click", function () {
        var url = buildShareURL(formId);
        if (url.length > 1500) {
          url = root.location.origin + root.location.pathname;
        }
        var h1 = document.querySelector("h1");
        var title = h1 ? h1.textContent : "Calculator";
        var text = encodeURIComponent(title + " — " + url);
        waBtn.href = "https://wa.me/?text=" + text;
      });
    }
  }

  /** Set up reset button */
  function initResetButton(formId) {
    var resetBtn = document.getElementById("resetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        var form = document.getElementById(formId);
        if (form) {
          form.querySelectorAll("input").forEach(function (el) { el.value = ""; });
          form.querySelectorAll("select").forEach(function (el) { el.selectedIndex = 0; });
        }
        clearErrors(formId);
        hide("results");
        hide("shareBar");
        var aftercard = document.getElementById("toolAftercard");
        if (aftercard) aftercard.classList.add("hidden");
        _resultsRevealed = false;
        // Clear URL params
        root.history.replaceState({}, "", root.location.pathname);
      });
    }
  }

  /**
   * Bidirectional slider ↔ input sync.
   * Updates the text input when slider moves and vice versa.
   */
  function initSliderSync(sliderId, inputId) {
    var slider = document.getElementById(sliderId);
    var input = document.getElementById(inputId);
    if (!slider || !input) return;

    slider.addEventListener("input", function () {
      input.value = slider.value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    input.addEventListener("input", function () {
      var num = parseFloat(input.value);
      if (!isNaN(num)) {
        slider.value = Math.min(Math.max(num, parseFloat(slider.min || 0)), parseFloat(slider.max || 100));
      }
    });
  }

  /**
   * Auto-calculate: debounced real-time calculation on input change.
   * Keeps the Calculate button visible and runs calcFn on every input/select change.
   */
  function initAutoCalc(formId, calcFn, delay) {
    delay = delay || 300;
    var form = document.getElementById(formId);
    if (!form) return;

    var timer = null;
    var debouncedCalc = function () {
      clearTimeout(timer);
      timer = setTimeout(function () { calcFn(); }, delay);
    };

    form.querySelectorAll("input, select").forEach(function (el) {
      el.addEventListener("input", debouncedCalc);
      el.addEventListener("change", debouncedCalc);
    });
  }

  /**
   * Apply default values to a form if no URL params and inputs are empty.
   * Reads defaults from the global toolDefaults object injected by the template.
   */
  function applyDefaults(formId, calcFn) {
    if (typeof toolDefaults === "undefined" || !toolDefaults) return;
    var params = new URLSearchParams(root.location.search);
    if (params.toString() !== "") return; // URL params take priority
    var form = document.getElementById(formId);
    if (!form) return;
    var keys = Object.keys(toolDefaults);
    for (var i = 0; i < keys.length; i++) {
      var el = document.getElementById(keys[i]);
      if (el && form.contains(el) && el.value === "") {
        el.value = toolDefaults[keys[i]];
      }
    }
    if (calcFn) calcFn();
  }

  /**
   * Animate a numeric value counting up in an element.
   * Works with formatted currency/number strings by extracting the number.
   */
  var _animFrames = {};

  function animateValue(elementId, endValue, duration) {
    duration = duration || 400;
    var el = document.getElementById(elementId);
    if (!el) return;

    if (_animFrames[elementId]) cancelAnimationFrame(_animFrames[elementId]);

    var start = 0;
    var startTime = null;
    var isCurrency = endValue.toString().indexOf("₹") !== -1;
    var numericEnd = parseFloat(endValue.toString().replace(/[₹,%\s]/g, "").replace(/,/g, ""));
    if (isNaN(numericEnd)) {
      el.textContent = endValue;
      return;
    }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = start + (numericEnd - start) * eased;

      if (isCurrency) {
        el.textContent = formatCurrency(Math.round(current));
      } else if (endValue.toString().indexOf("%") !== -1) {
        el.textContent = formatNumber(current, 1) + "%";
      } else if (endValue.toString().indexOf(".") !== -1) {
        el.textContent = formatNumber(current, 1);
      } else {
        el.textContent = formatNumber(Math.round(current));
      }

      if (progress < 1) {
        _animFrames[elementId] = requestAnimationFrame(step);
      } else {
        el.textContent = endValue; // Ensure exact final value
        delete _animFrames[elementId];
      }
    }

    _animFrames[elementId] = requestAnimationFrame(step);
  }

  // ── Results display ──────────────────────────

  /**
   * Render scenario comparison strip.
   *
   * Usage:
   *   FT.renderScenarios("scenarioStrip", {
   *     label: "Compare tenures",
   *     key: "emiAmount",               // result-value ID to highlight
   *     scenarios: [
   *       { title: "10 yr", values: { emiAmount: "₹33,000", totalInterest: "₹14.6L" } },
   *       { title: "20 yr", values: { emiAmount: "₹21,500", totalInterest: "₹26.6L" }, active: true },
   *       { title: "30 yr", values: { emiAmount: "₹18,900", totalInterest: "₹43.1L" } },
   *     ]
   *   });
   */
  function renderScenarios(containerId, opts) {
    var container = document.getElementById(containerId);
    if (!container || !opts || !opts.scenarios || opts.scenarios.length === 0) return;

    var key = opts.key || "";
    var activeVal = null;

    // Find the active scenario's primary value for diff calculation
    for (var i = 0; i < opts.scenarios.length; i++) {
      if (opts.scenarios[i].active && key) {
        var raw = opts.scenarios[i].values[key] || "";
        activeVal = parseFloat(String(raw).replace(/[₹,%×x\s]/g, "").replace(/,/g, ""));
        break;
      }
    }

    var html = "";
    if (opts.label) {
      html += '<span class="scenario-strip-label">' + escapeHtml(opts.label) + '</span>';
    }
    html += '<div class="scenario-cards">';

    for (var s = 0; s < opts.scenarios.length; s++) {
      var sc = opts.scenarios[s];
      var cls = sc.active ? "scenario-card scenario-card--active" : "scenario-card";
      var primaryVal = sc.values[key] || "";

      html += '<div class="' + cls + '">';
      html += '<div class="scenario-card-title">' + escapeHtml(sc.title) + '</div>';
      html += '<div class="scenario-card-value">' + escapeHtml(String(primaryVal)) + '</div>';

      // Show detail line if available
      if (sc.detail) {
        html += '<div class="scenario-card-detail">' + escapeHtml(sc.detail) + '</div>';
      }

      // Show diff badge for non-active scenarios
      if (!sc.active && activeVal != null && key) {
        var thisRaw = parseFloat(String(primaryVal).replace(/[₹,%×x\s]/g, "").replace(/,/g, ""));
        if (!isNaN(thisRaw) && !isNaN(activeVal) && activeVal !== 0) {
          var diffPct = ((thisRaw - activeVal) / Math.abs(activeVal) * 100);
          if (Math.abs(diffPct) >= 0.5) {
            var diffCls = diffPct < 0 ? "scenario-card-diff scenario-card-diff--less" : "scenario-card-diff scenario-card-diff--more";
            var sign = diffPct > 0 ? "+" : "";
            html += '<span class="' + diffCls + '">' + sign + Math.round(diffPct) + '%</span>';
          }
        }
      }

      html += '</div>';
    }

    html += '</div>';
    container.innerHTML = html;
    container.classList.remove("hidden");
  }

  /**
   * Render a list of ranked recommendation cards (e.g., income-tax optimizer moves).
   *
   * Items expected:
   *   { id, title, why, action, deltaTaxSaved, additionalOutflow, roi, tag, deadline }
   *
   * `why` and `action` are HTML-escaped except for a single allowed tag: <strong>.
   * Pass either an Array of items or a result object with .ranked.
   */
  function renderRankedCards(containerId, ranked) {
    var container = document.getElementById(containerId);
    if (!container) return;
    var items = Array.isArray(ranked) ? ranked : (ranked && ranked.ranked) || [];
    if (items.length === 0) {
      container.innerHTML = '<p class="ranked-cards__empty">You\u2019ve already optimised what we can see. Nice.</p>';
      var section = container.closest && container.closest(".optimizer-results");
      if (section) section.removeAttribute("hidden");
      return;
    }
    var html = "";
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var rankCls = i === 0 ? "ranked-card ranked-card--top" : (i === 1 ? "ranked-card ranked-card--secondary" : "ranked-card");
      var saved = formatINR(Math.round(it.deltaTaxSaved || 0));
      var roiTxt = isFinite(it.roi)
        ? (Math.round(it.roi * 100) + "% return per ₹ outflow")
        : "no extra outflow needed";
      var tagTxt = it.tag ? escapeHtml(it.tag) : "";
      html += '<article class="' + rankCls + '" data-rank="' + (i + 1) + '">';
      html += '<div class="ranked-card__rank">#' + (i + 1) + '</div>';
      html += '<div class="ranked-card__body">';
      html += '<h4 class="ranked-card__title">' + escapeHtml(it.title || "") + '</h4>';
      if (tagTxt) html += '<span class="ranked-card__tag">' + tagTxt + '</span>';
      html += '<p class="ranked-card__why">' + sanitizeStrong(it.why || "") + '</p>';
      html += '<p class="ranked-card__action">' + sanitizeStrong(it.action || "") + '</p>';
      html += '<div class="ranked-card__metrics">';
      html += '<span class="ranked-card__saved">Saves ' + escapeHtml(saved) + '/yr</span>';
      html += '<span class="ranked-card__roi">' + escapeHtml(roiTxt) + '</span>';
      html += '</div>';
      if (it.deadline && it.deadline.label) {
        html += '<p class="ranked-card__deadline">⏳ ' + escapeHtml(it.deadline.label) + '</p>';
      }
      html += '</div>';
      html += '</article>';
    }
    container.innerHTML = html;
    var section2 = container.closest && container.closest(".optimizer-results");
    if (section2) section2.removeAttribute("hidden");
  }

  /** Allow only <strong> and </strong> after escaping all other HTML. */
  function sanitizeStrong(str) {
    var escaped = escapeHtml(str);
    return escaped
      .replace(/&lt;strong&gt;/g, "<strong>")
      .replace(/&lt;\/strong&gt;/g, "</strong>");
  }

  /**
   * Show results content and hide placeholder.
   * Called automatically by show("results") — no need to call separately.
   * Briefly flashes the calculate button to "✓ Done" on first reveal.
   */
  function showResults() {
    var placeholder = document.getElementById("resultsPlaceholder");
    var content = document.getElementById("resultsContent");
    var shareBar = document.getElementById("shareBar");
    var aftercard = document.getElementById("toolAftercard");
    if (placeholder) placeholder.classList.add("hidden");
    if (content) content.classList.remove("hidden");
    if (shareBar) shareBar.classList.remove("hidden");
    if (aftercard) aftercard.classList.remove("hidden");

    // Brief button feedback on first calculation
    if (!_resultsRevealed) {
      _resultsRevealed = true;
      var btn = document.getElementById("calculateBtn");
      if (btn) {
        var orig = btn.textContent;
        btn.textContent = "✓ Done";
        btn.classList.add("btn-success-flash");
        setTimeout(function () {
          btn.textContent = orig;
          btn.classList.remove("btn-success-flash");
        }, 1200);
      }
    }

    // Embed mode: notify parent of new height after results render
    postEmbedHeight();
  }

  /**
   * postEmbedHeight — when running inside an iframe with ?embed=1, post
   * the current document height to the parent so it can resize the frame.
   * No-op when not embedded or when there's no parent window.
   */
  var _lastEmbedHeight = 0;
  function postEmbedHeight() {
    try {
      if (!document.documentElement.classList.contains("is-embed")) return;
      if (window.parent === window) return;
      var h = document.documentElement.scrollHeight;
      if (h === _lastEmbedHeight) return;
      _lastEmbedHeight = h;
      window.parent.postMessage({ type: "figuretools:resize", height: h }, "*");
    } catch (e) { /* cross-origin or no parent — ignore */ }
  }

  /**
   * initEmbedMode — wire up ResizeObserver + initial height post when
   * the page is loaded inside an iframe with ?embed=1. Idempotent.
   */
  var _embedInited = false;
  function initEmbedMode() {
    if (_embedInited) return;
    if (!document.documentElement.classList.contains("is-embed")) return;
    _embedInited = true;
    // Initial post
    postEmbedHeight();
    // Watch body for size changes (form expand, results render, etc.)
    if (typeof ResizeObserver !== "undefined") {
      try {
        var ro = new ResizeObserver(function () { postEmbedHeight(); });
        ro.observe(document.body);
      } catch (e) { /* ignore */ }
    }
    // Fallback: also re-post on window resize
    window.addEventListener("resize", postEmbedHeight);
  }

  /**
   * scrollToResults — kept for backward compatibility but now a no-op.
   * Results are visible side-by-side with the form, no scrolling needed.
   */
  function scrollToResults() {
    showResults();
  }

  /**
   * Initialise the info-bar tab switching.
   */
  function initInfoTabs() {
    var tabs = document.querySelectorAll(".info-tab");
    var tabArr = Array.prototype.slice.call(tabs);
    function activateTab(tab) {
      tabs.forEach(function (t) { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); t.setAttribute("tabindex", "-1"); });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      tab.setAttribute("tabindex", "0");
      tab.focus();
      var panels = document.querySelectorAll(".info-panel");
      panels.forEach(function (p) { p.classList.remove("active"); });
      var target = document.getElementById(tab.getAttribute("data-panel"));
      if (target) target.classList.add("active");
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { activateTab(tab); });
      tab.addEventListener("keydown", function (e) {
        var idx = tabArr.indexOf(tab);
        if (e.key === "ArrowRight") { e.preventDefault(); activateTab(tabArr[(idx + 1) % tabArr.length]); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); activateTab(tabArr[(idx - 1 + tabArr.length) % tabArr.length]); }
        else if (e.key === "Home") { e.preventDefault(); activateTab(tabArr[0]); }
        else if (e.key === "End") { e.preventDefault(); activateTab(tabArr[tabArr.length - 1]); }
      });
      if (i > 0) tab.setAttribute("tabindex", "-1");
    });
  }

  // ── HTML escaping ────────────────────────────

  /** Escape a string for safe insertion into HTML */
  function escapeHtml(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ── Calculator factory ───────────────────────

  /**
   * Create a standard calculator with common boilerplate wired up.
   *
   * Usage in inline <script>:
   *   FT.createCalculator({
   *     formId: "calcForm",           // required
   *     calculate: function() { … },  // required — the compute + display logic
   *     autoCalc: true,               // optional, default true — debounced auto-calc
   *     onInit: function() { … },     // optional — runs once after setup (e.g. toggle listeners)
   *   });
   *
   * The factory handles: button click, autoCalc, restoreFromURL, applyDefaults,
   * share buttons, reset button — the same 6-line boilerplate every tool repeats.
   */
  function createCalculator(opts) {
    var formId = opts.formId || "calcForm";
    var calcFn = opts.calculate;
    var autoCalc = opts.autoCalc !== false;

    if (!calcFn) { _warn("createCalculator: calculate function is required"); return; }

    var form = document.getElementById(formId);
    if (form && form.dataset.ftInit) { _warn("createCalculator: already initialized on #" + formId); return; }
    if (form) form.dataset.ftInit = "1";

    // Wire calculate button
    var btn = document.getElementById("calculateBtn");
    if (btn) btn.addEventListener("click", calcFn);

    // Enter key triggers calculate on form inputs
    if (form) {
      form.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          calcFn();
        }
      });
    }

    // Auto-calculate (debounced)
    if (autoCalc) initAutoCalc(formId, calcFn);

    // Custom init (e.g. toggle listeners)
    if (opts.onInit) opts.onInit();

    // Restore from URL or apply defaults
    if (restoreFromURL(formId)) {
      calcFn();
    } else {
      applyDefaults(formId, calcFn);
    }

    // Share + reset
    initShareButtons(formId);
    initResetButton(formId);

    // Restore on browser back/forward
    root.addEventListener('popstate', function() {
      if (restoreFromURL(formId)) calcFn();
    });
  }

  // ── Currency module ──────────────────────────
  // Runtime currency switcher. Default INR keeps existing pages and
  // tests unchanged; switching emits "ft:currency-change" so calculators
  // can re-render via createCalculator without a page reload.
  var _CURRENCY_KEY = "ft.currency";
  var _SUPPORTED = {
    INR: { symbol: "\u20B9", locale: "en-IN", decimals: 0 },
    USD: { symbol: "$",      locale: "en-US", decimals: 0 },
    EUR: { symbol: "\u20AC", locale: "de-DE", decimals: 0 },
    GBP: { symbol: "\u00A3", locale: "en-GB", decimals: 0 },
    AED: { symbol: "AED ",   locale: "en-AE", decimals: 0 }
  };
  var _activeCurrency = "INR";

  function _initCurrency() {
    if (typeof root.localStorage === "undefined") return;
    try {
      var stored = root.localStorage.getItem(_CURRENCY_KEY);
      if (stored && _SUPPORTED[stored]) _activeCurrency = stored;
    } catch { /* private mode etc. */ }
  }
  _initCurrency();

  function _curGetCurrency() { return _activeCurrency; }
  function _curSupported() { return Object.keys(_SUPPORTED); }
  function _curSetCurrency(code) {
    if (!_SUPPORTED[code] || code === _activeCurrency) return;
    _activeCurrency = code;
    try { root.localStorage.setItem(_CURRENCY_KEY, code); } catch { /* ignore */ }
    if (typeof root.CustomEvent === "function") {
      root.dispatchEvent(new root.CustomEvent("ft:currency-change", { detail: { currency: code } }));
    }
  }
  function _curFormat(num) {
    if (num == null || isNaN(num)) num = 0;
    var def = _SUPPORTED[_activeCurrency] || _SUPPORTED.INR;
    var n = Number(num);
    var rounded = def.decimals === 0 ? Math.round(n) : n;
    var body = rounded.toLocaleString(def.locale, {
      minimumFractionDigits: def.decimals,
      maximumFractionDigits: def.decimals
    });
    return def.symbol + body;
  }
  function _curSymbol(code) {
    var def = _SUPPORTED[code || _activeCurrency] || _SUPPORTED.INR;
    return def.symbol;
  }

  FT.currency = {
    getCurrency: _curGetCurrency,
    setCurrency: _curSetCurrency,
    supported:   _curSupported,
    format:      _curFormat,
    symbol:      _curSymbol
  };

  // ── Expose on FT namespace ───────────────────

  FT.formatINR       = formatINR;
  FT.formatCurrency  = formatCurrency;
  FT.formatNumber    = formatNumber;
  FT.getNum          = getNum;
  FT.getVal          = getVal;
  FT.setResult       = setResult;
  FT.setDecisionSummary = setDecisionSummary;
  FT.show            = show;
  FT.hide            = hide;
  FT.validateNum     = validateNum;
  FT.clearErrors     = clearErrors;
  FT.buildShareURL   = buildShareURL;
  FT.restoreFromURL  = restoreFromURL;
  FT.initShareButtons = initShareButtons;
  FT.initResetButton = initResetButton;
  FT.initSliderSync  = initSliderSync;
  FT.initAutoCalc    = initAutoCalc;
  FT.applyDefaults   = applyDefaults;
  FT.animateValue    = animateValue;
  FT.showResults     = showResults;
  FT.scrollToResults = scrollToResults;
  FT.initInfoTabs    = initInfoTabs;
  FT.createCalculator = createCalculator;
  FT.escapeHtml    = escapeHtml;
  FT.renderScenarios = renderScenarios;
  FT.renderRankedCards = renderRankedCards;
  FT.initEmbedMode   = initEmbedMode;
  FT.postEmbedHeight = postEmbedHeight;

  root.FT = FT;

  // ── Backward-compatible global aliases ───────
  // Existing 100 tool files call these as globals.
  // These aliases ensure zero breakage during migration.

  root.formatINR       = formatINR;
  root.formatCurrency  = formatCurrency;
  root.formatNumber    = formatNumber;
  root.getNum          = getNum;
  root.getVal          = getVal;
  root.setResult       = setResult;
  root.setDecisionSummary = setDecisionSummary;
  root.show            = show;
  root.hide            = hide;
  root.validateNum     = validateNum;
  root.clearErrors     = clearErrors;
  root.buildShareURL   = buildShareURL;
  root.restoreFromURL  = restoreFromURL;
  root.initShareButtons = initShareButtons;
  root.initResetButton = initResetButton;
  root.initSliderSync  = initSliderSync;
  root.initAutoCalc    = initAutoCalc;
  root.applyDefaults   = applyDefaults;
  root.animateValue    = animateValue;
  root.showResults     = showResults;
  root.scrollToResults = scrollToResults;
  root.initInfoTabs    = initInfoTabs;
  root.createCalculator = createCalculator;
  root.escapeHtml    = escapeHtml;
  root.renderScenarios = renderScenarios;

  // Auto-init embed mode when DOM is ready (no-op when not embedded).
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initEmbedMode);
    } else {
      initEmbedMode();
    }
  }

})(typeof window !== "undefined" ? window : this);
