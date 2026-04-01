/**
 * Shared utilities for figuretools.com
 * Formatting, input handling, URL state, validation
 */

/** Format a number as Indian currency string (no symbol) */
function formatINR(num) {
  if (num == null || isNaN(num)) return "0";
  const n = Math.round(Number(num));
  return n.toLocaleString("en-IN");
}

/** Format number with ₹ symbol */
function formatCurrency(num) {
  return "₹" + formatINR(num);
}

/** Format a number with commas (Indian grouping) */
function formatNumber(num, decimals = 0) {
  if (num == null || isNaN(num)) return "0";
  return Number(num).toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Parse a numeric value from an input element, return NaN if invalid */
function getNum(id) {
  const el = document.getElementById(id);
  if (!el) return NaN;
  const val = parseFloat(el.value);
  return val;
}

/** Get string value from input/select */
function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value : "";
}

/** Set result text content safely (no innerHTML — XSS safe) */
function setResult(id, text) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = String(text);
  if (el.classList.contains("result-value")) {
    el.classList.remove("pop");
    void el.offsetWidth; // force reflow to re-trigger animation
    el.classList.add("pop");
  }
}

/** Show/hide an element */
function show(id) {
  const el = typeof id === "string" ? document.getElementById(id) : id;
  if (el) {
    el.classList.remove("hidden");
    if (id === "results") showResults();
  }
}

function hide(id) {
  const el = typeof id === "string" ? document.getElementById(id) : id;
  if (el) el.classList.add("hidden");
}

/** Validate a number input: non-empty, numeric, within optional bounds */
function validateNum(id, { min = -Infinity, max = Infinity, required = true } = {}) {
  const el = document.getElementById(id);
  if (!el) return false;
  const val = el.value.trim();
  const errEl = document.getElementById(id + "-error");

  function showErr(msg) {
    el.classList.add("input-error");
    if (errEl) { errEl.textContent = msg; errEl.classList.add("visible"); errEl.setAttribute("role", "alert"); }
  }
  function clearErr() {
    el.classList.remove("input-error");
    if (errEl) { errEl.classList.remove("visible"); errEl.removeAttribute("role"); }
  }

  if (required && val === "") { showErr("This field is required"); return false; }
  if (val === "" && !required) { clearErr(); return true; }

  const num = parseFloat(val);
  if (isNaN(num)) { showErr("Enter a valid number"); return false; }
  if (num < min) { showErr("Minimum value is " + min); return false; }
  if (num > max) { showErr("Maximum value is " + max); return false; }

  clearErr();
  return true;
}

/** Clear all validation errors in a form */
function clearErrors(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.querySelectorAll(".input-error").forEach(el => el.classList.remove("input-error"));
  form.querySelectorAll(".error-msg").forEach(el => el.classList.remove("visible"));
}

/**
 * Build a shareable URL from current input values.
 * Reads all inputs/selects inside the given form ID.
 */
function buildShareURL(formId) {
  const form = document.getElementById(formId);
  if (!form) return window.location.href;
  const params = new URLSearchParams();
  form.querySelectorAll("input, select").forEach(el => {
    if (el.id && el.value !== "") {
      params.set(el.id, el.value);
    }
  });
  return window.location.origin + window.location.pathname + "?" + params.toString();
}

/** Restore input values from URL query parameters (safe — uses .value setter, not innerHTML) */
function restoreFromURL(formId) {
  const params = new URLSearchParams(window.location.search);
  if (params.toString() === "") return false;
  const form = document.getElementById(formId);
  if (!form) return false;
  let restored = false;
  params.forEach((value, key) => {
    const el = document.getElementById(key);
    if (el && form.contains(el)) {
      // Sanitize: only allow expected characters for number/date/select inputs
      const sanitized = value.replace(/[<>"'&]/g, "");
      if (el.type === "number") {
        const num = parseFloat(sanitized);
        if (!isNaN(num)) { el.value = num; restored = true; }
      } else {
        el.value = sanitized;
        restored = true;
      }
    }
  });
  return restored;
}

/** Set up share buttons (copy link + WhatsApp) */
function initShareButtons(formId) {
  const copyBtn = document.getElementById("copyLinkBtn");
  const waBtn = document.getElementById("whatsappBtn");

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const url = buildShareURL(formId);
      navigator.clipboard.writeText(url).then(() => {
        const orig = copyBtn.textContent;
        copyBtn.textContent = "✓ Copied!";
        setTimeout(() => { copyBtn.textContent = orig; }, 2000);
      });
    });
  }

  if (waBtn) {
    waBtn.addEventListener("click", (e) => {
      const url = buildShareURL(formId);
      const title = document.querySelector("h1")?.textContent || "Calculator";
      const text = encodeURIComponent(title + " — " + url);
      waBtn.href = "https://wa.me/?text=" + text;
    });
  }
}

/** Set up reset button */
function initResetButton(formId) {
  const resetBtn = document.getElementById("resetBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      const form = document.getElementById(formId);
      if (form) {
        form.querySelectorAll("input").forEach(el => { el.value = ""; });
        form.querySelectorAll("select").forEach(el => { el.selectedIndex = 0; });
      }
      clearErrors(formId);
      hide("results");
      hide("shareBar");
      _resultsRevealed = false;
      // Clear URL params
      window.history.replaceState({}, "", window.location.pathname);
    });
  }
}

/**
 * Bidirectional slider ↔ input sync.
 * Updates the text input when slider moves and vice versa.
 */
function initSliderSync(sliderId, inputId) {
  const slider = document.getElementById(sliderId);
  const input = document.getElementById(inputId);
  if (!slider || !input) return;

  slider.addEventListener("input", () => {
    input.value = slider.value;
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  input.addEventListener("input", () => {
    const num = parseFloat(input.value);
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
  var debouncedCalc = function() {
    clearTimeout(timer);
    timer = setTimeout(function() {
      calcFn();
    }, delay);
  };

  form.querySelectorAll("input, select").forEach(function(el) {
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
  var params = new URLSearchParams(window.location.search);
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
function animateValue(elementId, endValue, duration) {
  duration = duration || 400;
  var el = document.getElementById(elementId);
  if (!el) return;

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
      requestAnimationFrame(step);
    } else {
      el.textContent = endValue; // Ensure exact final value
    }
  }

  requestAnimationFrame(step);
}

/**
 * Show results content and hide placeholder.
 * Called automatically by show("results") — no need to call separately.
 */
function showResults() {
  var placeholder = document.getElementById("resultsPlaceholder");
  var content = document.getElementById("resultsContent");
  var shareBar = document.getElementById("shareBar");
  if (placeholder) placeholder.classList.add("hidden");
  if (content) content.classList.remove("hidden");
  if (shareBar) shareBar.classList.remove("hidden");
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
  tabs.forEach(function(tab) {
    tab.addEventListener("click", function() {
      tabs.forEach(function(t) { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      var panels = document.querySelectorAll(".info-panel");
      panels.forEach(function(p) { p.classList.remove("active"); });
      var target = document.getElementById(tab.getAttribute("data-panel"));
      if (target) target.classList.add("active");
    });
  });
}
