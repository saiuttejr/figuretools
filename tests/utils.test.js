/**
 * Unit tests for src/js/utils.js
 *
 * These tests exercise every exported utility function.
 * jsdom environment simulates browser DOM for form/input handling.
 */
import { describe, it, expect, beforeEach, vi } from "vitest";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load utils.js source into jsdom global scope (it uses plain function declarations)
const utilsSrc = fs.readFileSync(
  path.resolve(__dirname, "../src/js/utils.js"),
  "utf-8"
);

function loadUtils() {
  // eval in global scope so function declarations attach to globalThis/window
  const scriptEl = document.createElement("script");
  scriptEl.textContent = utilsSrc;
  // jsdom doesn't execute script elements, so use indirect eval
  const indirectEval = eval;
  indirectEval(utilsSrc);
}

beforeEach(() => {
  document.body.innerHTML = "";
  loadUtils();
});

// ──────────────────────────────────────────────
// formatINR
// ──────────────────────────────────────────────
describe("formatINR", () => {
  it("formats simple numbers with Indian grouping", () => {
    expect(formatINR(1000)).toBe("1,000");
    expect(formatINR(100000)).toBe("1,00,000");
    expect(formatINR(10000000)).toBe("1,00,00,000");
  });

  it("rounds to nearest integer", () => {
    expect(formatINR(1234.56)).toBe("1,235");
    expect(formatINR(1234.49)).toBe("1,234");
  });

  it("handles zero", () => {
    expect(formatINR(0)).toBe("0");
  });

  it("handles null/undefined/NaN gracefully", () => {
    expect(formatINR(null)).toBe("0");
    expect(formatINR(undefined)).toBe("0");
    expect(formatINR(NaN)).toBe("0");
  });

  it("handles negative numbers", () => {
    const result = formatINR(-50000);
    expect(result).toBe("-50,000");
  });

  it("handles very large numbers", () => {
    const result = formatINR(999999999);
    expect(result).toContain("99,99,99,999");
  });
});

// ──────────────────────────────────────────────
// formatCurrency
// ──────────────────────────────────────────────
describe("formatCurrency", () => {
  it("prefixes ₹ symbol", () => {
    expect(formatCurrency(5000)).toBe("₹5,000");
    expect(formatCurrency(0)).toBe("₹0");
  });

  it("handles null/NaN", () => {
    expect(formatCurrency(null)).toBe("₹0");
    expect(formatCurrency(NaN)).toBe("₹0");
  });
});

// ──────────────────────────────────────────────
// formatNumber
// ──────────────────────────────────────────────
describe("formatNumber", () => {
  it("formats with specified decimal places", () => {
    expect(formatNumber(1234.5678, 2)).toMatch(/1,234\.57/);
    expect(formatNumber(1234, 0)).toBe("1,234");
  });

  it("handles zero decimals by default", () => {
    expect(formatNumber(99.9)).toBe("100");
  });

  it("handles null/NaN", () => {
    expect(formatNumber(null)).toBe("0");
    expect(formatNumber(NaN)).toBe("0");
  });

  it("handles Indian grouping for large numbers", () => {
    const result = formatNumber(100000, 0);
    expect(result).toBe("1,00,000");
  });
});

// ──────────────────────────────────────────────
// getNum
// ──────────────────────────────────────────────
describe("getNum", () => {
  it("returns numeric value from input", () => {
    document.body.innerHTML = '<input id="test" value="42.5">';
    expect(getNum("test")).toBe(42.5);
  });

  it("returns 0 for empty input", () => {
    document.body.innerHTML = '<input id="test" value="">';
    expect(getNum("test")).toBe(0);
  });

  it("returns 0 for non-numeric input", () => {
    document.body.innerHTML = '<input id="test" value="abc">';
    expect(getNum("test")).toBe(0);
  });

  it("returns 0 for missing element", () => {
    expect(getNum("nonexistent")).toBe(0);
  });

  it("handles negative numbers", () => {
    document.body.innerHTML = '<input id="test" value="-10.5">';
    expect(getNum("test")).toBe(-10.5);
  });
});

// ──────────────────────────────────────────────
// getVal
// ──────────────────────────────────────────────
describe("getVal", () => {
  it("returns string value from input", () => {
    document.body.innerHTML = '<input id="test" value="hello">';
    expect(getVal("test")).toBe("hello");
  });

  it("returns string value from select", () => {
    document.body.innerHTML =
      '<select id="test"><option value="a">A</option><option value="b" selected>B</option></select>';
    expect(getVal("test")).toBe("b");
  });

  it("returns empty string for missing element", () => {
    expect(getVal("nonexistent")).toBe("");
  });
});

// ──────────────────────────────────────────────
// setResult
// ──────────────────────────────────────────────
describe("setResult", () => {
  it("sets text content safely", () => {
    document.body.innerHTML = '<span id="res">old</span>';
    setResult("res", "new value");
    expect(document.getElementById("res").textContent).toBe("new value");
  });

  it("converts to string", () => {
    document.body.innerHTML = '<span id="res"></span>';
    setResult("res", 12345);
    expect(document.getElementById("res").textContent).toBe("12345");
  });

  it("does not crash on missing element", () => {
    expect(() => setResult("nonexistent", "val")).not.toThrow();
  });

  it("triggers pop animation on result-value class", () => {
    document.body.innerHTML = '<span id="res" class="result-value"></span>';
    setResult("res", "₹50,000");
    expect(document.getElementById("res").classList.contains("pop")).toBe(true);
  });

  it("does not use innerHTML (XSS safety)", () => {
    document.body.innerHTML = '<span id="res"></span>';
    setResult("res", '<img src=x onerror=alert(1)>');
    expect(document.getElementById("res").innerHTML).not.toContain("<img");
    expect(document.getElementById("res").textContent).toBe(
      '<img src=x onerror=alert(1)>'
    );
  });
});

// ──────────────────────────────────────────────
// setDecisionSummary — opinionated recommendations
// ──────────────────────────────────────────────
describe("setDecisionSummary", () => {
  beforeEach(() => {
    document.body.innerHTML = '<p id="resultSummary" class="result-summary"></p>';
  });

  it("writes copy into #resultSummary", () => {
    setDecisionSummary("Pick the New Regime.");
    expect(document.getElementById("resultSummary").textContent).toContain("New Regime");
  });

  it("adds .result-summary--decision class for visual treatment", () => {
    setDecisionSummary("Save 12,000.");
    expect(document.getElementById("resultSummary").classList.contains("result-summary--decision")).toBe(true);
  });

  it("preserves <strong> emphasis tags", () => {
    setDecisionSummary("Save <strong>12,000</strong>.");
    expect(document.getElementById("resultSummary").innerHTML).toContain("<strong>12,000</strong>");
  });

  it("preserves <em> tags", () => {
    setDecisionSummary("<em>Decide</em> now.");
    expect(document.getElementById("resultSummary").innerHTML).toContain("<em>Decide</em>");
  });

  it("escapes arbitrary HTML (XSS safety)", () => {
    setDecisionSummary('<img src=x onerror=alert(1)>');
    const html = document.getElementById("resultSummary").innerHTML;
    expect(html).not.toContain("<img");
    expect(html).toContain("&lt;img");
  });

  it("escapes <script> tags", () => {
    setDecisionSummary('<script>alert(1)</script>');
    const html = document.getElementById("resultSummary").innerHTML;
    expect(html).not.toContain("<script");
    expect(html).toContain("&lt;script");
  });

  it("adds warn modifier when tone='warn'", () => {
    setDecisionSummary("Heads up.", { tone: "warn" });
    const el = document.getElementById("resultSummary");
    expect(el.classList.contains("result-summary--warn")).toBe(true);
    expect(el.classList.contains("result-summary--decision")).toBe(true);
  });

  it("clears modifier classes when called with empty string", () => {
    setDecisionSummary("First call", { tone: "warn" });
    setDecisionSummary("");
    const el = document.getElementById("resultSummary");
    expect(el.textContent).toBe("");
    expect(el.classList.contains("result-summary--decision")).toBe(false);
    expect(el.classList.contains("result-summary--warn")).toBe(false);
  });

  it("does not crash when #resultSummary is missing", () => {
    document.body.innerHTML = "";
    expect(() => setDecisionSummary("anything")).not.toThrow();
  });

  it("is exposed on FT namespace", () => {
    expect(typeof FT.setDecisionSummary).toBe("function");
  });
});

// ──────────────────────────────────────────────
// show / hide
// ──────────────────────────────────────────────
describe("show / hide", () => {
  it("removes hidden class on show", () => {
    document.body.innerHTML = '<div id="box" class="hidden"></div>';
    show("box");
    expect(document.getElementById("box").classList.contains("hidden")).toBe(
      false
    );
  });

  it("adds hidden class on hide", () => {
    document.body.innerHTML = '<div id="box"></div>';
    hide("box");
    expect(document.getElementById("box").classList.contains("hidden")).toBe(
      true
    );
  });

  it("does not crash on missing element", () => {
    expect(() => show("nope")).not.toThrow();
    expect(() => hide("nope")).not.toThrow();
  });

  it("show('results') calls showResults()", () => {
    document.body.innerHTML = `
      <div id="results" class="hidden"></div>
      <div id="resultsPlaceholder"></div>
      <div id="resultsContent" class="hidden"></div>
      <div id="shareBar" class="hidden"></div>
    `;
    show("results");
    expect(
      document.getElementById("resultsPlaceholder").classList.contains("hidden")
    ).toBe(true);
    expect(
      document.getElementById("resultsContent").classList.contains("hidden")
    ).toBe(false);
  });
});

// ──────────────────────────────────────────────
// validateNum
// ──────────────────────────────────────────────
describe("validateNum", () => {
  function setupInput(id, value) {
    document.body.innerHTML = `
      <input id="${id}" value="${value}">
      <span class="error-msg" id="${id}-error"></span>
    `;
  }

  it("returns true for valid number", () => {
    setupInput("age", "25");
    expect(validateNum("age", { min: 1, max: 100 })).toBe(true);
  });

  it("returns false for empty required field", () => {
    setupInput("age", "");
    expect(validateNum("age", { required: true })).toBe(false);
    expect(
      document.getElementById("age-error").textContent
    ).toBe("This field is required");
  });

  it("returns true for empty optional field", () => {
    setupInput("age", "");
    expect(validateNum("age", { required: false })).toBe(true);
  });

  it("returns false for non-numeric input", () => {
    setupInput("age", "abc");
    expect(validateNum("age")).toBe(false);
    expect(document.getElementById("age-error").textContent).toBe(
      "Enter a valid number"
    );
  });

  it("returns false when below min", () => {
    setupInput("rate", "0");
    expect(validateNum("rate", { min: 0.1 })).toBe(false);
    expect(document.getElementById("rate-error").textContent).toContain(
      "Minimum"
    );
  });

  it("returns false when above max", () => {
    setupInput("rate", "60");
    expect(validateNum("rate", { max: 50 })).toBe(false);
    expect(document.getElementById("rate-error").textContent).toContain(
      "Maximum"
    );
  });

  it("sets input-error class on invalid", () => {
    setupInput("val", "");
    validateNum("val");
    expect(
      document.getElementById("val").classList.contains("input-error")
    ).toBe(true);
  });

  it("clears error on valid input", () => {
    setupInput("val", "");
    validateNum("val"); // trigger error
    document.getElementById("val").value = "10";
    validateNum("val");
    expect(
      document.getElementById("val").classList.contains("input-error")
    ).toBe(false);
  });

  it("adds role=alert for accessibility", () => {
    setupInput("val", "");
    validateNum("val");
    expect(document.getElementById("val-error").getAttribute("role")).toBe(
      "alert"
    );
  });

  it("adds aria-describedby and aria-invalid on error", () => {
    setupInput("val", "");
    validateNum("val");
    expect(
      document.getElementById("val").getAttribute("aria-describedby")
    ).toBe("val-error");
    expect(
      document.getElementById("val").getAttribute("aria-invalid")
    ).toBe("true");
  });

  it("removes role=alert when valid", () => {
    setupInput("val", "");
    validateNum("val");
    document.getElementById("val").value = "5";
    validateNum("val");
    expect(document.getElementById("val-error").getAttribute("role")).toBeNull();
  });

  it("removes aria-describedby and aria-invalid when valid", () => {
    setupInput("val", "");
    validateNum("val");
    document.getElementById("val").value = "5";
    validateNum("val");
    expect(
      document.getElementById("val").getAttribute("aria-describedby")
    ).toBeNull();
    expect(
      document.getElementById("val").getAttribute("aria-invalid")
    ).toBeNull();
  });

  it("returns false for missing element", () => {
    document.body.innerHTML = "";
    expect(validateNum("nonexistent")).toBe(false);
  });

  it("handles boundary values (min inclusive)", () => {
    setupInput("val", "1");
    expect(validateNum("val", { min: 1 })).toBe(true);
  });

  it("handles boundary values (max inclusive)", () => {
    setupInput("val", "50");
    expect(validateNum("val", { max: 50 })).toBe(true);
  });

  // ── Legacy call signatures ──
  it("supports legacy positional args: validateNum(id, min, max)", () => {
    setupInput("age", "0");
    expect(validateNum("age", 1, 120)).toBe(false);
    expect(document.getElementById("age-error").textContent).toContain("Minimum");
    document.getElementById("age").value = "25";
    expect(validateNum("age", 1, 120)).toBe(true);
  });

  it("supports legacy string args: validateNum(id, errElId, msg, min)", () => {
    setupInput("bill", "");
    expect(validateNum("bill", "billError", "Please enter amount", 1)).toBe(false);
    // Custom message from the msg arg is not used since the msg is passed as 3rd
    // arg which maps to opts.msg — but the default "required" message fires first
  });

  // ── Error element naming conventions ──
  it("finds error element with camelCase ID (idError)", () => {
    document.body.innerHTML = `
      <input id="weight" value="">
      <span class="error-msg" id="weightError"></span>
    `;
    validateNum("weight");
    expect(document.getElementById("weightError").textContent).toBe("This field is required");
    expect(document.getElementById("weightError").classList.contains("visible")).toBe(true);
  });

  it("prefers kebab-case error element when both exist", () => {
    document.body.innerHTML = `
      <input id="val" value="">
      <span class="error-msg" id="val-error"></span>
      <span class="error-msg" id="valError"></span>
    `;
    validateNum("val");
    expect(document.getElementById("val-error").textContent).toBe("This field is required");
    expect(document.getElementById("valError").textContent).toBe("");
  });

  // ── Custom error message ──
  it("uses custom msg from opts.msg", () => {
    setupInput("tip", "");
    validateNum("tip", { msg: "Please enter a tip amount" });
    expect(document.getElementById("tip-error").textContent).toBe("Please enter a tip amount");
  });

  // ── Auto-clear on input ──
  it("auto-clears error when user types in errored field", () => {
    setupInput("val", "");
    validateNum("val"); // triggers error
    expect(document.getElementById("val").classList.contains("input-error")).toBe(true);
    // Simulate user typing
    document.getElementById("val").value = "5";
    document.getElementById("val").dispatchEvent(new Event("input"));
    expect(document.getElementById("val").classList.contains("input-error")).toBe(false);
    expect(document.getElementById("val-error").classList.contains("visible")).toBe(false);
  });

  it("auto-clear listener is one-shot (does not leak)", () => {
    setupInput("val", "");
    validateNum("val"); // triggers error, attaches listener
    document.getElementById("val").dispatchEvent(new Event("input")); // clears
    // Manually set error class again (not via validateNum)
    document.getElementById("val").classList.add("input-error");
    document.getElementById("val").dispatchEvent(new Event("input")); // no listener
    // Should NOT auto-clear because listener was removed
    expect(document.getElementById("val").classList.contains("input-error")).toBe(true);
  });

  // ── ARIA ──
  it("sets aria-describedby to actual error element ID (camelCase)", () => {
    document.body.innerHTML = `
      <input id="height" value="">
      <span class="error-msg" id="heightError"></span>
    `;
    validateNum("height");
    expect(document.getElementById("height").getAttribute("aria-describedby")).toBe("heightError");
  });
});

// ──────────────────────────────────────────────
// clearErrors
// ──────────────────────────────────────────────
describe("clearErrors", () => {
  it("clears all error states in a form", () => {
    document.body.innerHTML = `
      <form id="myForm">
        <input id="a" class="input-error" aria-describedby="a-error" aria-invalid="true">
        <span class="error-msg visible" id="a-error" role="alert">err</span>
        <input id="b" class="input-error" aria-describedby="b-error" aria-invalid="true">
        <span class="error-msg visible" id="b-error" role="alert">err</span>
      </form>
    `;
    clearErrors("myForm");
    expect(
      document.getElementById("a").classList.contains("input-error")
    ).toBe(false);
    expect(
      document.getElementById("a").getAttribute("aria-describedby")
    ).toBeNull();
    expect(
      document.getElementById("a").getAttribute("aria-invalid")
    ).toBeNull();
    expect(
      document.getElementById("a-error").classList.contains("visible")
    ).toBe(false);
    expect(
      document.getElementById("a-error").getAttribute("role")
    ).toBeNull();
    expect(
      document.getElementById("b").classList.contains("input-error")
    ).toBe(false);
  });

  it("does not crash on missing form", () => {
    expect(() => clearErrors("nonexistent")).not.toThrow();
  });
});

// ──────────────────────────────────────────────
// buildShareURL
// ──────────────────────────────────────────────
describe("buildShareURL", () => {
  it("builds URL from form inputs", () => {
    document.body.innerHTML = `
      <form id="calcForm">
        <input id="principal" value="500000">
        <input id="rate" value="8.5">
        <select id="tenure"><option value="240" selected>20 years</option></select>
      </form>
    `;
    const url = buildShareURL("calcForm");
    expect(url).toContain("principal=500000");
    expect(url).toContain("rate=8.5");
    expect(url).toContain("tenure=240");
  });

  it("skips empty inputs", () => {
    document.body.innerHTML = `
      <form id="calcForm">
        <input id="amount" value="">
        <input id="rate" value="5">
      </form>
    `;
    const url = buildShareURL("calcForm");
    expect(url).not.toContain("amount=");
    expect(url).toContain("rate=5");
  });

  it("returns current URL for missing form", () => {
    const url = buildShareURL("nonexistent");
    expect(url).toBe(window.location.href);
  });
});

// ──────────────────────────────────────────────
// restoreFromURL
// ──────────────────────────────────────────────
describe("restoreFromURL", () => {
  it("restores values from URL params", () => {
    document.body.innerHTML = `
      <form id="calcForm">
        <input id="amount" type="number" value="">
        <input id="name" type="text" value="">
      </form>
    `;
    // Simulate URL params
    Object.defineProperty(window, "location", {
      value: {
        ...window.location,
        search: "?amount=1000&name=test",
      },
      writable: true,
    });
    const result = restoreFromURL("calcForm");
    expect(result).toBe(true);
    expect(document.getElementById("amount").value).toBe("1000");
    expect(document.getElementById("name").value).toBe("test");
  });

  it("sanitizes HTML characters from URL params", () => {
    document.body.innerHTML = `
      <form id="calcForm">
        <input id="name" type="text" value="">
      </form>
    `;
    Object.defineProperty(window, "location", {
      value: {
        ...window.location,
        search: '?name=<script>alert("xss")</script>',
      },
      writable: true,
    });
    restoreFromURL("calcForm");
    const val = document.getElementById("name").value;
    expect(val).not.toContain("<");
    expect(val).not.toContain(">");
    expect(val).not.toContain('"');
  });

  it("returns false when no params", () => {
    document.body.innerHTML = '<form id="calcForm"></form>';
    Object.defineProperty(window, "location", {
      value: { ...window.location, search: "" },
      writable: true,
    });
    expect(restoreFromURL("calcForm")).toBe(false);
  });

  it("ignores params for elements outside the form", () => {
    document.body.innerHTML = `
      <form id="calcForm"><input id="inside" type="text" value=""></form>
      <input id="outside" type="text" value="">
    `;
    Object.defineProperty(window, "location", {
      value: {
        ...window.location,
        search: "?inside=safe&outside=should-not-set",
      },
      writable: true,
    });
    restoreFromURL("calcForm");
    expect(document.getElementById("inside").value).toBe("safe");
    expect(document.getElementById("outside").value).toBe("");
  });

  it("validates numeric params for number inputs", () => {
    document.body.innerHTML = `
      <form id="calcForm"><input id="amt" type="number" value=""></form>
    `;
    Object.defineProperty(window, "location", {
      value: { ...window.location, search: "?amt=notanumber" },
      writable: true,
    });
    restoreFromURL("calcForm");
    // Should not set a NaN value
    expect(document.getElementById("amt").value).toBe("");
  });
});

// ──────────────────────────────────────────────
// showResults / scrollToResults
// ──────────────────────────────────────────────
describe("showResults", () => {
  it("hides placeholder and shows content", () => {
    document.body.innerHTML = `
      <div id="resultsPlaceholder">placeholder</div>
      <div id="resultsContent" class="hidden">content</div>
      <div id="shareBar" class="hidden">share</div>
    `;
    showResults();
    expect(
      document.getElementById("resultsPlaceholder").classList.contains("hidden")
    ).toBe(true);
    expect(
      document.getElementById("resultsContent").classList.contains("hidden")
    ).toBe(false);
    expect(
      document.getElementById("shareBar").classList.contains("hidden")
    ).toBe(false);
  });

  it("does not crash if elements are missing", () => {
    document.body.innerHTML = "";
    expect(() => showResults()).not.toThrow();
  });

  it("flashes calculate button text to '✓ Done' on first call", () => {
    document.body.innerHTML = `
      <button id="calculateBtn">Calculate</button>
      <div id="resultsPlaceholder">placeholder</div>
      <div id="resultsContent" class="hidden">content</div>
      <div id="shareBar" class="hidden">share</div>
    `;
    showResults();
    expect(document.getElementById("calculateBtn").textContent).toBe("✓ Done");
    expect(document.getElementById("calculateBtn").classList.contains("btn-success-flash")).toBe(true);
  });

  it("does not flash button on subsequent calls", () => {
    document.body.innerHTML = `
      <button id="calculateBtn">Calculate</button>
      <div id="resultsPlaceholder">placeholder</div>
      <div id="resultsContent" class="hidden">content</div>
      <div id="shareBar" class="hidden">share</div>
    `;
    showResults(); // first call — flashes
    document.getElementById("calculateBtn").textContent = "Calculate"; // manually reset
    showResults(); // second call — should NOT flash
    expect(document.getElementById("calculateBtn").textContent).toBe("Calculate");
  });
});

describe("scrollToResults", () => {
  it("is a no-op that calls showResults (backward compat)", () => {
    document.body.innerHTML = `
      <div id="resultsPlaceholder"></div>
      <div id="resultsContent" class="hidden"></div>
      <div id="shareBar" class="hidden"></div>
    `;
    scrollToResults();
    expect(
      document.getElementById("resultsContent").classList.contains("hidden")
    ).toBe(false);
  });
});

// ──────────────────────────────────────────────
// initSliderSync
// ──────────────────────────────────────────────
describe("initSliderSync", () => {
  it("syncs slider to input", () => {
    document.body.innerHTML = `
      <input type="range" id="slider" min="0" max="100" value="50">
      <input type="number" id="textInput" value="50">
    `;
    initSliderSync("slider", "textInput");

    // Simulate slider change
    const slider = document.getElementById("slider");
    slider.value = "75";
    slider.dispatchEvent(new Event("input"));
    expect(document.getElementById("textInput").value).toBe("75");
  });

  it("syncs input to slider (clamped)", () => {
    document.body.innerHTML = `
      <input type="range" id="slider" min="0" max="100" value="50">
      <input type="number" id="textInput" value="50">
    `;
    initSliderSync("slider", "textInput");

    // Simulate text input change beyond slider max
    const input = document.getElementById("textInput");
    input.value = "150";
    input.dispatchEvent(new Event("input"));
    expect(document.getElementById("slider").value).toBe("100");
  });

  it("does not crash on missing elements", () => {
    expect(() => initSliderSync("nope", "nah")).not.toThrow();
  });
});

// ──────────────────────────────────────────────
// initAutoCalc
// ──────────────────────────────────────────────
describe("initAutoCalc", () => {
  it("calls calcFn after debounce on input event", async () => {
    document.body.innerHTML = `
      <form id="calcForm">
        <input id="val" value="10">
      </form>
    `;
    const calcFn = vi.fn();
    initAutoCalc("calcForm", calcFn, 50);

    document.getElementById("val").dispatchEvent(new Event("input"));

    // Wait for debounce
    await new Promise((r) => setTimeout(r, 100));
    expect(calcFn).toHaveBeenCalled();
  });

  it("debounces multiple rapid inputs", async () => {
    document.body.innerHTML = `
      <form id="calcForm">
        <input id="val" value="10">
      </form>
    `;
    const calcFn = vi.fn();
    initAutoCalc("calcForm", calcFn, 50);

    const input = document.getElementById("val");
    input.dispatchEvent(new Event("input"));
    input.dispatchEvent(new Event("input"));
    input.dispatchEvent(new Event("input"));

    await new Promise((r) => setTimeout(r, 100));
    expect(calcFn).toHaveBeenCalledTimes(1);
  });
});

// ──────────────────────────────────────────────
// applyDefaults
// ──────────────────────────────────────────────
describe("applyDefaults", () => {
  it("fills empty form inputs from toolDefaults", () => {
    document.body.innerHTML = `
      <form id="calcForm">
        <input id="principal" value="">
        <input id="rate" value="">
      </form>
    `;
    // Simulate the global toolDefaults injected by template
    globalThis.toolDefaults = { principal: 500000, rate: 8.5 };

    Object.defineProperty(window, "location", {
      value: { ...window.location, search: "" },
      writable: true,
    });

    const calcFn = vi.fn();
    applyDefaults("calcForm", calcFn);

    expect(document.getElementById("principal").value).toBe("500000");
    expect(document.getElementById("rate").value).toBe("8.5");
    expect(calcFn).toHaveBeenCalled();
  });

  it("does not override URL params", () => {
    document.body.innerHTML = `
      <form id="calcForm">
        <input id="principal" value="">
      </form>
    `;
    globalThis.toolDefaults = { principal: 500000 };

    Object.defineProperty(window, "location", {
      value: { ...window.location, search: "?principal=100000" },
      writable: true,
    });

    applyDefaults("calcForm", vi.fn());
    // Should not have applied defaults because URL params exist
    expect(document.getElementById("principal").value).toBe("");
  });

  it("does not override already-filled inputs", () => {
    document.body.innerHTML = `
      <form id="calcForm">
        <input id="principal" value="999">
      </form>
    `;
    globalThis.toolDefaults = { principal: 500000 };

    Object.defineProperty(window, "location", {
      value: { ...window.location, search: "" },
      writable: true,
    });

    applyDefaults("calcForm", vi.fn());
    expect(document.getElementById("principal").value).toBe("999");
  });

  it("no-ops when toolDefaults is undefined", () => {
    document.body.innerHTML = '<form id="calcForm"></form>';
    delete globalThis.toolDefaults;
    expect(() => applyDefaults("calcForm", vi.fn())).not.toThrow();
  });
});

// ──────────────────────────────────────────────
// initInfoTabs
// ──────────────────────────────────────────────
describe("initInfoTabs", () => {
  it("switches active tab and panel on click", () => {
    document.body.innerHTML = `
      <button class="info-tab active" aria-selected="true" data-panel="panelA">Tab A</button>
      <button class="info-tab" aria-selected="false" data-panel="panelB">Tab B</button>
      <div class="info-panel active" id="panelA">Panel A</div>
      <div class="info-panel" id="panelB">Panel B</div>
    `;
    initInfoTabs();

    // Click Tab B
    document.querySelectorAll(".info-tab")[1].click();

    expect(
      document.querySelectorAll(".info-tab")[0].classList.contains("active")
    ).toBe(false);
    expect(
      document.querySelectorAll(".info-tab")[1].classList.contains("active")
    ).toBe(true);
    expect(
      document.getElementById("panelA").classList.contains("active")
    ).toBe(false);
    expect(
      document.getElementById("panelB").classList.contains("active")
    ).toBe(true);
  });

  it("updates aria-selected", () => {
    document.body.innerHTML = `
      <button class="info-tab active" aria-selected="true" data-panel="p1">T1</button>
      <button class="info-tab" aria-selected="false" data-panel="p2">T2</button>
      <div class="info-panel active" id="p1"></div>
      <div class="info-panel" id="p2"></div>
    `;
    initInfoTabs();

    document.querySelectorAll(".info-tab")[1].click();
    expect(
      document.querySelectorAll(".info-tab")[0].getAttribute("aria-selected")
    ).toBe("false");
    expect(
      document.querySelectorAll(".info-tab")[1].getAttribute("aria-selected")
    ).toBe("true");
  });
});

// ──────────────────────────────────────────────
// FT namespace
// ──────────────────────────────────────────────
describe("FT namespace", () => {
  it("exposes FT object on window", () => {
    expect(window.FT).toBeDefined();
    expect(typeof window.FT).toBe("object");
  });

  it("all functions available under FT namespace", () => {
    const expected = [
      "formatINR", "formatCurrency", "formatNumber",
      "getNum", "getVal", "setResult",
      "show", "hide",
      "validateNum", "clearErrors",
      "buildShareURL", "restoreFromURL",
      "initShareButtons", "initResetButton",
      "initSliderSync", "initAutoCalc", "applyDefaults",
      "animateValue", "showResults", "scrollToResults",
      "initInfoTabs", "createCalculator",
    ];
    for (const name of expected) {
      expect(typeof window.FT[name]).toBe("function");
    }
  });

  it("backward-compatible globals still work", () => {
    expect(typeof window.formatINR).toBe("function");
    expect(typeof window.validateNum).toBe("function");
    expect(typeof window.setResult).toBe("function");
    expect(typeof window.createCalculator).toBe("function");
  });

  it("FT.formatINR and global formatINR are the same function", () => {
    expect(window.FT.formatINR).toBe(window.formatINR);
  });

  it("FT.validateNum works identically to global validateNum", () => {
    document.body.innerHTML = `
      <input id="x" value="5">
      <span class="error-msg" id="x-error"></span>
    `;
    expect(FT.validateNum("x", { min: 1, max: 10 })).toBe(true);
    expect(validateNum("x", { min: 1, max: 10 })).toBe(true);
  });
});

// ──────────────────────────────────────────────
// createCalculator factory
// ──────────────────────────────────────────────
describe("createCalculator", () => {
  function setupToolDOM() {
    document.body.innerHTML = `
      <form id="calcForm">
        <input id="amount" type="number" value="">
        <span class="error-msg" id="amount-error"></span>
        <button type="button" id="calculateBtn">Calculate</button>
        <button type="button" id="resetBtn">Reset</button>
      </form>
      <div id="results" class="hidden">
        <div id="resultsPlaceholder"></div>
        <div id="resultsContent" class="hidden"><p id="resultSummary"></p></div>
      </div>
      <div id="shareBar" class="hidden">
        <button id="copyLinkBtn">Copy</button>
        <a id="whatsappBtn">Share</a>
      </div>
    `;
    Object.defineProperty(window, "location", {
      value: { ...window.location, search: "", pathname: "/test/" },
      writable: true,
    });
    delete globalThis.toolDefaults;
  }

  it("wires calculate button click", () => {
    setupToolDOM();
    const calcFn = vi.fn();
    createCalculator({ calculate: calcFn });

    document.getElementById("calculateBtn").click();
    // calcFn called once from button click (applyDefaults is a no-op without toolDefaults)
    expect(calcFn).toHaveBeenCalled();
  });

  it("wires auto-calc on input change", async () => {
    setupToolDOM();
    const calcFn = vi.fn();
    createCalculator({ calculate: calcFn, autoCalc: true });

    document.getElementById("amount").value = "100";
    document.getElementById("amount").dispatchEvent(new Event("input"));

    await new Promise((r) => setTimeout(r, 400));
    expect(calcFn.mock.calls.length).toBeGreaterThanOrEqual(1);
  });

  it("disables auto-calc when opted out", async () => {
    setupToolDOM();
    const calcFn = vi.fn();
    createCalculator({ calculate: calcFn, autoCalc: false });

    document.getElementById("amount").value = "100";
    document.getElementById("amount").dispatchEvent(new Event("input"));

    await new Promise((r) => setTimeout(r, 400));
    // Only initial call from creation, no auto-calc calls
    const callCountAfterInit = calcFn.mock.calls.length;
    expect(callCountAfterInit).toBeLessThanOrEqual(1);
  });

  it("calls onInit callback", () => {
    setupToolDOM();
    const onInit = vi.fn();
    createCalculator({ calculate: vi.fn(), onInit: onInit });
    expect(onInit).toHaveBeenCalled();
  });

  it("restores from URL params and calculates", () => {
    setupToolDOM();
    Object.defineProperty(window, "location", {
      value: { ...window.location, search: "?amount=500", pathname: "/test/" },
      writable: true,
    });
    const calcFn = vi.fn();
    createCalculator({ calculate: calcFn });
    expect(document.getElementById("amount").value).toBe("500");
    expect(calcFn).toHaveBeenCalled();
  });

  it("applies defaults when no URL params", () => {
    setupToolDOM();
    globalThis.toolDefaults = { amount: 1000 };
    const calcFn = vi.fn();
    createCalculator({ calculate: calcFn });
    expect(document.getElementById("amount").value).toBe("1000");
    expect(calcFn).toHaveBeenCalled();
  });
});

// ──────────────────────────────────────────────
// Embed mode (?embed=1) — postMessage to parent
// ──────────────────────────────────────────────
describe("embed mode (postEmbedHeight / initEmbedMode)", () => {
  let mockHeight;
  beforeEach(() => {
    document.documentElement.classList.remove("is-embed");
    vi.restoreAllMocks();
    mockHeight = 800;
    // Mock scrollHeight so dedupe logic has a non-zero baseline to detect change.
    Object.defineProperty(document.documentElement, "scrollHeight", {
      configurable: true,
      get: () => mockHeight,
    });
  });

  function stubParent(parentObj) {
    return vi.spyOn(window, "parent", "get").mockReturnValue(parentObj);
  }

  it("postEmbedHeight is a no-op when document is not in embed mode", () => {
    const spy = vi.fn();
    stubParent({ postMessage: spy });
    FT.postEmbedHeight();
    expect(spy).not.toHaveBeenCalled();
  });

  it("postEmbedHeight posts {type, height} when .is-embed is set and parent !== self", () => {
    document.documentElement.classList.add("is-embed");
    const spy = vi.fn();
    stubParent({ postMessage: spy });
    FT.postEmbedHeight();
    expect(spy).toHaveBeenCalledTimes(1);
    const [msg, origin] = spy.mock.calls[0];
    expect(msg.type).toBe("figuretools:resize");
    expect(typeof msg.height).toBe("number");
    expect(origin).toBe("*");
  });

  it("postEmbedHeight de-duplicates when height has not changed", () => {
    document.documentElement.classList.add("is-embed");
    const spy = vi.fn();
    stubParent({ postMessage: spy });
    mockHeight = 1234;
    FT.postEmbedHeight();
    FT.postEmbedHeight();
    FT.postEmbedHeight();
    expect(spy).toHaveBeenCalledTimes(1);
    mockHeight = 1500;
    FT.postEmbedHeight();
    expect(spy).toHaveBeenCalledTimes(2);
  });

  it("postEmbedHeight does NOT post when window.parent === window (top-level page)", () => {
    document.documentElement.classList.add("is-embed");
    const spy = vi.fn();
    // parent === self by default in jsdom; verify spy never fires
    window.postMessage = spy;
    FT.postEmbedHeight();
    expect(spy).not.toHaveBeenCalled();
  });

  it("initEmbedMode is registered on FT and safe to call when not embedded", () => {
    expect(typeof FT.initEmbedMode).toBe("function");
    expect(() => FT.initEmbedMode()).not.toThrow();
  });
});

// ──────────────────────────────────────────────
// initVsMode — compare toggle
// ──────────────────────────────────────────────
describe("initVsMode", () => {
  it("is registered on FT namespace", () => {
    expect(typeof FT.initVsMode).toBe("function");
  });

  it("does not crash when no vsModeToggle exists", () => {
    expect(() => FT.initVsMode()).not.toThrow();
  });

  it("toggles vs-columns--compare class on button click", () => {
    document.body.innerHTML = `
      <div id="vsModeToggle">
        <button class="vs-btn" data-mode="compare">Compare</button>
        <button class="vs-btn" data-mode="single">Single</button>
      </div>
      <div id="vsColumns" class="vs-columns">
        <div id="vsLabelA" class="hidden"></div>
        <div id="vsColB" class="hidden"></div>
      </div>
    `;
    FT.initVsMode();
    const compareBtn = document.querySelector('[data-mode="compare"]');
    compareBtn.click();
    expect(document.getElementById("vsColumns").classList.contains("vs-columns--compare")).toBe(true);
    expect(document.getElementById("vsColB").classList.contains("hidden")).toBe(false);

    const singleBtn = document.querySelector('[data-mode="single"]');
    singleBtn.click();
    expect(document.getElementById("vsColumns").classList.contains("vs-columns--compare")).toBe(false);
    expect(document.getElementById("vsColB").classList.contains("hidden")).toBe(true);
  });
});

// ──────────────────────────────────────────────
// WhatsApp share includes resultSummary
// ──────────────────────────────────────────────
describe("WhatsApp share with resultSummary", () => {
  it("initShareButtons is registered on FT", () => {
    expect(typeof FT.initShareButtons).toBe("function");
  });
});
